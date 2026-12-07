export type ClaimStatus = 'New' | 'Inspection' | 'Approved' | 'Rejected';

export type FilterStatus = 'All' | ClaimStatus;

export interface Claim {
  claimNo: string;
  serial: string;
  model: string;
  city: string;
  date: string;
  status: ClaimStatus;
}

export interface ClaimSummaryCounts {
  total: number;
  New: number;
  Inspection: number;
  Approved: number;
  Rejected: number;
}

export interface PendingTransition {
  claim: Claim;
  nextStatus: ClaimStatus;
}
