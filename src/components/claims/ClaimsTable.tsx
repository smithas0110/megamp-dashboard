import {
  ArrowRight,
  Check,
  Eye,
  Lock,
  SearchX,
  X,
} from 'lucide-react';
import type { Claim, ClaimStatus } from '../../types/claim';
import { getAllowedNextStatuses, isTerminalStatus } from '../../utils/claimWorkflow';
import { StatusBadge } from '../ui/StatusBadge';

interface ClaimsTableProps {
  claims: Claim[];
  searchQuery: string;
  statusFilter: string;
  onTransitionClick: (claim: Claim, nextStatus: ClaimStatus) => void;
  onSelectClaim: (claimNo: string) => void;
  onClearSearch: () => void;
  onClearFilters: () => void;
}

function ClaimActions({
  claim,
  onTransitionClick,
  onSelectClaim,
}: {
  claim: Claim;
  onTransitionClick: (claim: Claim, nextStatus: ClaimStatus) => void;
  onSelectClaim: (claimNo: string) => void;
}) {
  const allowedNext = getAllowedNextStatuses(claim.status);
  const terminal = isTerminalStatus(claim.status);

  return (
    <div className="flex flex-wrap items-center gap-1.5 xl:flex-nowrap">
      {!terminal &&
        allowedNext.map((nextStatus) => {
          if (nextStatus === 'Inspection') {
            return (
              <button
                key={nextStatus}
                type="button"
                onClick={() => onTransitionClick(claim, nextStatus)}
                className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                <span>Start Inspection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            );
          }

          if (nextStatus === 'Approved') {
            return (
              <button
                key={nextStatus}
                type="button"
                onClick={() => onTransitionClick(claim, nextStatus)}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Approve</span>
              </button>
            );
          }

          return (
            <button
              key={nextStatus}
              type="button"
              onClick={() => onTransitionClick(claim, nextStatus)}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reject</span>
            </button>
          );
        })}

      {terminal && (
        <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
          <Lock className="h-3 w-3" aria-hidden="true" />
          <span>Locked</span>
        </span>
      )}

      <button
        type="button"
        onClick={() => onSelectClaim(claim.claimNo)}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
        aria-label={`View details for ${claim.claimNo}`}
      >
        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Details</span>
      </button>
    </div>
  );
}

export function ClaimsTable({
  claims,
  searchQuery,
  statusFilter,
  onTransitionClick,
  onSelectClaim,
  onClearSearch,
  onClearFilters,
}: ClaimsTableProps) {
  if (claims.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-navy-900 dark:text-white">
          No matching warranty claims
        </h3>
        <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
          No claims matched
          {searchQuery.trim() ? (
            <>
              {' '}
              query{' '}
              <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
                "{searchQuery}"
              </span>
            </>
          ) : null}
          {statusFilter !== 'All' ? (
            <>
              {' '}
              with status{' '}
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {statusFilter}
              </span>
            </>
          ) : null}
          .
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {searchQuery.trim() && (
            <button
              type="button"
              onClick={onClearSearch}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Clear Search
            </button>
          )}
          <button
            type="button"
            onClick={onClearFilters}
            className="rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 dark:bg-megamp-orange dark:hover:bg-megamp-orangeHover"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop & Tablet Table View */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
              <th className="px-3.5 py-3">Claim Number</th>
              <th className="px-3 py-3">Battery Serial Number</th>
              <th className="px-3 py-3">Battery Model</th>
              <th className="px-3 py-3">City</th>
              <th className="px-3 py-3">Claim Date</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3.5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {claims.map((claim) => (
              <tr
                key={claim.claimNo}
                className="transition-colors hover:bg-slate-50/90 dark:hover:bg-slate-800/60"
              >
                <td className="whitespace-nowrap px-3.5 py-3 font-mono text-xs font-semibold text-navy-900 dark:text-white">
                  <button
                    type="button"
                    onClick={() => onSelectClaim(claim.claimNo)}
                    className="hover:text-megamp-orange hover:underline"
                  >
                    {claim.claimNo}
                  </button>
                </td>
                <td className="whitespace-nowrap px-3 py-3 font-mono text-xs text-slate-700 dark:text-slate-300">
                  {claim.serial}
                </td>
                <td className="whitespace-nowrap px-3 py-3 font-medium text-slate-800 dark:text-slate-200">
                  {claim.model}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-600 dark:text-slate-300">
                  {claim.city}
                </td>
                <td className="whitespace-nowrap px-3 py-3 tabular-nums text-slate-600 dark:text-slate-300">
                  {claim.date}
                </td>
                <td className="whitespace-nowrap px-3 py-3">
                  <StatusBadge status={claim.status} />
                </td>
                <td className="whitespace-nowrap px-3.5 py-3">
                  <ClaimActions
                    claim={claim}
                    onTransitionClick={onTransitionClick}
                    onSelectClaim={onSelectClaim}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="divide-y divide-slate-200 dark:divide-slate-800 md:hidden">
        {claims.map((claim) => (
          <div key={claim.claimNo} className="space-y-3 bg-white p-4 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3">
              <div>
                <button
                  type="button"
                  onClick={() => onSelectClaim(claim.claimNo)}
                  className="font-mono text-sm font-bold text-navy-900 hover:text-megamp-orange dark:text-white"
                >
                  {claim.claimNo}
                </button>
                <div className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {claim.serial}
                </div>
              </div>
              <StatusBadge status={claim.status} />
            </div>

            <dl className="grid grid-cols-2 gap-2 rounded-lg bg-slate-50 p-3 text-xs dark:bg-slate-800/70">
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Model</dt>
                <dd className="font-semibold text-slate-800 dark:text-slate-200">{claim.model}</dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">City</dt>
                <dd className="font-semibold text-slate-800 dark:text-slate-200">{claim.city}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-slate-500 dark:text-slate-400">Claim Date</dt>
                <dd className="font-medium tabular-nums text-slate-700 dark:text-slate-300">
                  {claim.date}
                </dd>
              </div>
            </dl>

            <ClaimActions
              claim={claim}
              onTransitionClick={onTransitionClick}
              onSelectClaim={onSelectClaim}
            />
          </div>
        ))}
      </div>
    </>
  );
}
