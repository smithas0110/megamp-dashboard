import '../../shared/claims-core.js';
import type { Claim, ClaimStatus, ClaimSummaryCounts, FilterStatus } from '../types/claim';

const core = globalThis.__MEGAMP_CLAIMS_CORE__;

export const CLAIM_STATUSES: readonly ClaimStatus[] = core.CLAIM_STATUSES;
export const WORKFLOW_TRANSITIONS = core.WORKFLOW_TRANSITIONS;

export function getAllowedNextStatuses(status: ClaimStatus): ClaimStatus[] {
  return core.getAllowedNextStatuses(status);
}

export function isTerminalStatus(status: ClaimStatus): boolean {
  return core.isTerminalStatus(status);
}

export function canTransitionStatus(currentStatus: ClaimStatus, nextStatus: ClaimStatus): boolean {
  return core.canTransitionStatus(currentStatus, nextStatus);
}

export function requiresConfirmation(nextStatus: ClaimStatus): boolean {
  return core.requiresConfirmation(nextStatus);
}

export function transitionClaimStatus(
  claims: Claim[],
  claimNo: string,
  nextStatus: ClaimStatus
): { claims: Claim[]; updated: boolean } {
  return core.transitionClaimStatus(claims, claimNo, nextStatus);
}

export function calculateClaimCounts(claims: Claim[]): ClaimSummaryCounts {
  return core.calculateClaimCounts(claims);
}

export function filterClaims(
  claims: Claim[],
  searchQuery: string,
  statusFilter: FilterStatus
): Claim[] {
  return core.filterClaims(claims, searchQuery, statusFilter);
}

export function validateClaimsArray(data: unknown): data is Claim[] {
  return core.validateClaimsArray(data);
}
