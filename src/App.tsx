import { useState } from 'react';
import { Info, X } from 'lucide-react';
import { ClaimDetailsModal } from './components/claims/ClaimDetailsModal';
import { ClaimsFilterBar } from './components/claims/ClaimsFilterBar';
import { ClaimsTable } from './components/claims/ClaimsTable';
import { TransitionConfirmModal } from './components/claims/TransitionConfirmModal';
import { SummaryCards } from './components/dashboard/SummaryCards';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { useClaims } from './hooks/useClaims';

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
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
  } = useClaims();

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        summaryCounts={summaryCounts}
        statusFilter={statusFilter}
        onSelectStatusFilter={setStatusFilter}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onResetDemoData={resetDemoData}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          {statusMessage && (
            <div
              role="status"
              className="flex items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900 shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <Info className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
              <button
                type="button"
                onClick={dismissMessage}
                aria-label="Dismiss notification"
                className="rounded p-1 text-sky-700 hover:bg-sky-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <SummaryCards
            counts={summaryCounts}
            activeFilter={statusFilter}
            onSelectFilter={setStatusFilter}
          />

          <section
            aria-label="Claims management"
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-4 sm:px-6">
              <div>
                <h2 className="text-base font-bold text-navy-900">Warranty Claims Queue</h2>
                <p className="text-xs text-slate-500">
                  Demonstration dataset &bull; Workflow: New &rarr; Inspection &rarr; Approved /
                  Rejected
                </p>
              </div>
            </div>

            <ClaimsFilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onClearSearch={clearSearch}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              onClearFilters={clearFilters}
              totalCount={claims.length}
              filteredCount={filteredClaims.length}
            />

            <ClaimsTable
              claims={filteredClaims}
              searchQuery={searchQuery}
              statusFilter={statusFilter}
              onTransitionClick={requestStatusChange}
              onSelectClaim={setSelectedClaimNo}
              onClearSearch={clearSearch}
              onClearFilters={clearFilters}
            />
          </section>
        </main>
      </div>

      <ClaimDetailsModal
        claim={selectedClaim}
        onClose={() => setSelectedClaimNo(null)}
        onTransitionClick={requestStatusChange}
      />

      <TransitionConfirmModal
        pendingTransition={pendingTransition}
        onConfirm={confirmPendingTransition}
        onCancel={cancelPendingTransition}
      />
    </div>
  );
}

export default App;
