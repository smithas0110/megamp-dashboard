import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  loadClaimsFromStorage,
  resetClaimsStorage,
  saveClaimsToStorage,
} from '../services/claimStorage';
import type { Claim, ClaimStatus, FilterStatus, PendingTransition } from '../types/claim';
import {
  calculateClaimCounts,
  filterClaims,
  requiresConfirmation,
  transitionClaimStatus,
} from '../utils/claimWorkflow';

export function useClaims() {
  const initialLoad = useMemo(() => loadClaimsFromStorage(), []);

  const [claims, setClaims] = useState<Claim[]>(initialLoad.claims);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('All');
  const [selectedClaimNo, setSelectedClaimNo] = useState<string | null>(null);
  const [pendingTransition, setPendingTransition] = useState<PendingTransition | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(initialLoad.notice);
  const [storageAvailable] = useState<boolean>(initialLoad.storageAvailable);

  useEffect(() => {
    if (storageAvailable) {
      saveClaimsToStorage(claims);
    }
  }, [claims, storageAvailable]);

  const summaryCounts = useMemo(() => calculateClaimCounts(claims), [claims]);

  const filteredClaims = useMemo(
    () => filterClaims(claims, searchQuery, statusFilter),
    [claims, searchQuery, statusFilter]
  );

  const selectedClaim = useMemo(
    () => claims.find((c) => c.claimNo === selectedClaimNo) ?? null,
    [claims, selectedClaimNo]
  );

  const applyTransition = useCallback((claimNo: string, nextStatus: ClaimStatus) => {
    setClaims((prevClaims) => {
      const result = transitionClaimStatus(prevClaims, claimNo, nextStatus);
      if (result.updated) {
        setStatusMessage(`Claim ${claimNo} updated to ${nextStatus}.`);
      }
      return result.claims;
    });
  }, []);

  const requestStatusChange = useCallback(
    (claim: Claim, nextStatus: ClaimStatus) => {
      if (requiresConfirmation(nextStatus)) {
        setPendingTransition({ claim, nextStatus });
        return;
      }
      applyTransition(claim.claimNo, nextStatus);
    },
    [applyTransition]
  );

  const confirmPendingTransition = useCallback(() => {
    if (!pendingTransition) {
      return;
    }
    applyTransition(pendingTransition.claim.claimNo, pendingTransition.nextStatus);
    setPendingTransition(null);
  }, [pendingTransition, applyTransition]);

  const cancelPendingTransition = useCallback(() => {
    setPendingTransition(null);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setStatusFilter('All');
  }, []);

  const resetDemoData = useCallback(() => {
    const freshClaims = resetClaimsStorage();
    setClaims(freshClaims);
    setSearchQuery('');
    setStatusFilter('All');
    setPendingTransition(null);
    setSelectedClaimNo(null);
    setStatusMessage('Demo dataset restored to the original 15 sample claims.');
  }, []);

  const dismissMessage = useCallback(() => {
    setStatusMessage(null);
  }, []);

  return {
    claims,
    filteredClaims,
    summaryCounts,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    selectedClaim,
    setSelectedClaimNo,
    pendingTransition,
    requestStatusChange,
    confirmPendingTransition,
    cancelPendingTransition,
    clearSearch,
    clearFilters,
    resetDemoData,
    statusMessage,
    dismissMessage,
    storageAvailable,
  };
}
