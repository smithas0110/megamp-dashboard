import { describe, expect, it } from 'vitest';
import { getInitialClaims, SAMPLE_CLAIMS } from '../data/claims';
import {
  CLAIMS_STORAGE_KEY,
  loadClaimsFromStorage,
  resetClaimsStorage,
  saveClaimsToStorage,
} from '../services/claimStorage';
import {
  calculateClaimCounts,
  canTransitionStatus,
  filterClaims,
  getAllowedNextStatuses,
  isTerminalStatus,
  requiresConfirmation,
  transitionClaimStatus,
} from './claimWorkflow';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

describe('Sample Dataset Integrity', () => {
  it('contains exactly 15 unique claims across all 4 statuses', () => {
    expect(SAMPLE_CLAIMS).toHaveLength(15);

    const claimNos = new Set(SAMPLE_CLAIMS.map((c) => c.claimNo));
    const serials = new Set(SAMPLE_CLAIMS.map((c) => c.serial));
    const statuses = new Set(SAMPLE_CLAIMS.map((c) => c.status));

    expect(claimNos.size).toBe(15);
    expect(serials.size).toBe(15);
    expect(statuses).toEqual(new Set(['New', 'Inspection', 'Approved', 'Rejected']));
  });

  it('matches the PRD claim schema structure', () => {
    for (const claim of SAMPLE_CLAIMS) {
      expect(Object.keys(claim).sort()).toEqual([
        'city',
        'claimNo',
        'date',
        'model',
        'serial',
        'status',
      ]);
    }
  });
});

describe('Summary Counts & Filtering', () => {
  it('calculates dynamic counts accurately', () => {
    const counts = calculateClaimCounts(getInitialClaims());
    expect(counts).toEqual({
      total: 15,
      New: 4,
      Inspection: 4,
      Approved: 4,
      Rejected: 3,
    });
  });

  it('filters by claim number and serial number case-insensitively', () => {
    const claims = getInitialClaims();
    expect(filterClaims(claims, 'wc-1001', 'All')).toHaveLength(1);
    expect(filterClaims(claims, 'MB12-240518-0042', 'All')).toHaveLength(1);
    expect(filterClaims(claims, '240518', 'All')[0]?.claimNo).toBe('WC-1001');
  });

  it('combines search query and status filter', () => {
    const claims = getInitialClaims();
    expect(filterClaims(claims, 'WC-1001', 'Inspection')).toHaveLength(1);
    expect(filterClaims(claims, 'WC-1001', 'New')).toHaveLength(0);
    expect(filterClaims(claims, '', 'Rejected')).toHaveLength(3);
  });
});

describe('Claim Workflow Transitions', () => {
  it('enforces New -> Inspection -> Approved / Rejected strictly', () => {
    expect(getAllowedNextStatuses('New')).toEqual(['Inspection']);
    expect(getAllowedNextStatuses('Inspection')).toEqual(['Approved', 'Rejected']);
    expect(getAllowedNextStatuses('Approved')).toEqual([]);
    expect(getAllowedNextStatuses('Rejected')).toEqual([]);

    expect(canTransitionStatus('New', 'Inspection')).toBe(true);
    expect(canTransitionStatus('New', 'Approved')).toBe(false);
    expect(canTransitionStatus('New', 'Rejected')).toBe(false);
    expect(canTransitionStatus('Approved', 'Inspection')).toBe(false);
    expect(isTerminalStatus('Approved')).toBe(true);
    expect(isTerminalStatus('Rejected')).toBe(true);
    expect(isTerminalStatus('Inspection')).toBe(false);
  });

  it('requires confirmation only for Approved and Rejected', () => {
    expect(requiresConfirmation('Inspection')).toBe(false);
    expect(requiresConfirmation('Approved')).toBe(true);
    expect(requiresConfirmation('Rejected')).toBe(true);
  });

  it('updates claim status on valid transition and ignores invalid transition', () => {
    const claims = getInitialClaims();
    const step1 = transitionClaimStatus(claims, 'WC-1002', 'Inspection');
    expect(step1.updated).toBe(true);
    expect(step1.claims.find((c) => c.claimNo === 'WC-1002')?.status).toBe('Inspection');

    const step2 = transitionClaimStatus(step1.claims, 'WC-1002', 'Approved');
    expect(step2.updated).toBe(true);
    expect(step2.claims.find((c) => c.claimNo === 'WC-1002')?.status).toBe('Approved');

    const invalidTerminal = transitionClaimStatus(step2.claims, 'WC-1002', 'Rejected');
    expect(invalidTerminal.updated).toBe(false);
    expect(invalidTerminal.claims.find((c) => c.claimNo === 'WC-1002')?.status).toBe('Approved');
  });
});

describe('LocalStorage Persistence', () => {
  it('initializes from sample claims on first visit and persists updates', () => {
    const storage = createMemoryStorage();
    const firstLoad = loadClaimsFromStorage(storage);
    expect(firstLoad.claims).toHaveLength(15);
    expect(firstLoad.notice).toBeNull();

    const updated = transitionClaimStatus(firstLoad.claims, 'WC-1002', 'Inspection').claims;
    expect(saveClaimsToStorage(updated, storage)).toBe(true);

    const reload = loadClaimsFromStorage(storage);
    expect(reload.claims.find((c) => c.claimNo === 'WC-1002')?.status).toBe('Inspection');

    const reset = resetClaimsStorage(storage);
    expect(reset.find((c) => c.claimNo === 'WC-1002')?.status).toBe('New');
  });

  it('recovers gracefully from corrupted or invalid storage data', () => {
    const storage = createMemoryStorage();
    storage.setItem(CLAIMS_STORAGE_KEY, '{invalid json');
    const corrupted = loadClaimsFromStorage(storage);
    expect(corrupted.claims).toHaveLength(15);
    expect(corrupted.notice).toBeTruthy();

    storage.setItem(CLAIMS_STORAGE_KEY, JSON.stringify([{ claimNo: 'bad' }]));
    const invalidSchema = loadClaimsFromStorage(storage);
    expect(invalidSchema.claims).toHaveLength(15);
    expect(invalidSchema.notice).toBeTruthy();
  });
});
