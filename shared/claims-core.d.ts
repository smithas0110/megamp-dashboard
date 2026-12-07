import type { Claim, ClaimStatus, ClaimSummaryCounts, FilterStatus } from '../src/types/claim';

export interface MegampClaimsCore {
  CLAIM_STATUSES: readonly ClaimStatus[];
  WORKFLOW_TRANSITIONS: Record<ClaimStatus, readonly ClaimStatus[]>;
  SAMPLE_CLAIMS: readonly Claim[];
  cloneSampleClaims: () => Claim[];
  isValidClaimStatus: (status: string) => status is ClaimStatus;
  getAllowedNextStatuses: (status: ClaimStatus) => ClaimStatus[];
  isTerminalStatus: (status: ClaimStatus) => boolean;
  canTransitionStatus: (currentStatus: ClaimStatus, nextStatus: ClaimStatus) => boolean;
  requiresConfirmation: (nextStatus: ClaimStatus) => boolean;
  transitionClaimStatus: (
    claims: Claim[],
    claimNo: string,
    nextStatus: ClaimStatus
  ) => { claims: Claim[]; updated: boolean };
  calculateClaimCounts: (claims: Claim[]) => ClaimSummaryCounts;
  filterClaims: (claims: Claim[], searchQuery: string, statusFilter: FilterStatus) => Claim[];
  isValidClaimRecord: (item: unknown) => item is Claim;
  validateClaimsArray: (data: unknown) => data is Claim[];
}

declare global {
  var __MEGAMP_CLAIMS_CORE__: MegampClaimsCore;
}

export {};
