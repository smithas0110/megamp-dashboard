import { getInitialClaims } from '../data/claims';
import type { Claim } from '../types/claim';
import { validateClaimsArray } from '../utils/claimWorkflow';

export const CLAIMS_STORAGE_KEY = 'megamp_warranty_claims_v1';

export interface StorageLoadResult {
  claims: Claim[];
  notice: string | null;
  storageAvailable: boolean;
}

function getStorage(storage?: Storage): Storage | null {
  if (storage) {
    return storage;
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function loadClaimsFromStorage(storage?: Storage): StorageLoadResult {
  const targetStorage = getStorage(storage);
  if (!targetStorage) {
    return {
      claims: getInitialClaims(),
      notice: 'Browser localStorage is unavailable; changes apply to the current session only.',
      storageAvailable: false,
    };
  }

  try {
    const raw = targetStorage.getItem(CLAIMS_STORAGE_KEY);
    if (raw === null) {
      const initial = getInitialClaims();
      saveClaimsToStorage(initial, targetStorage);
      return {
        claims: initial,
        notice: null,
        storageAvailable: true,
      };
    }

    const parsed: unknown = JSON.parse(raw);
    if (!validateClaimsArray(parsed)) {
      const fallback = getInitialClaims();
      saveClaimsToStorage(fallback, targetStorage);
      return {
        claims: fallback,
        notice: 'Stored demo data was invalid and has been restored to the default 15 sample claims.',
        storageAvailable: true,
      };
    }

    return {
      claims: parsed,
      notice: null,
      storageAvailable: true,
    };
  } catch {
    const fallback = getInitialClaims();
    try {
      targetStorage.setItem(CLAIMS_STORAGE_KEY, JSON.stringify(fallback));
    } catch {
      // Ignore write failures when storage is restricted
    }
    return {
      claims: fallback,
      notice: 'Stored demo data could not be read and has been restored to the default 15 sample claims.',
      storageAvailable: true,
    };
  }
}

export function saveClaimsToStorage(claims: Claim[], storage?: Storage): boolean {
  const targetStorage = getStorage(storage);
  if (!targetStorage) {
    return false;
  }
  try {
    targetStorage.setItem(CLAIMS_STORAGE_KEY, JSON.stringify(claims));
    return true;
  } catch {
    return false;
  }
}

export function resetClaimsStorage(storage?: Storage): Claim[] {
  const freshClaims = getInitialClaims();
  saveClaimsToStorage(freshClaims, storage);
  return freshClaims;
}
