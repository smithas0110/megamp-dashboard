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
    <div className="flex flex-wrap items-center gap-1.5 md:flex-nowrap">
      {!terminal &&
        allowedNext.map((nextStatus) => {
          if (nextStatus === 'Inspection') {
            return (
              <button
                key={nextStatus}
                type="button"
                onClick={() => onTransitionClick(claim, nextStatus)}
                className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-navy-800"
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
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reject</span>
            </button>
          );
        })}

      {terminal && (
        <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
          <Lock className="h-3 w-3" aria-hidden="true" />
          <span>Locked</span>
        </span>
      )}

      <button
        type="button"
        onClick={() => onSelectClaim(claim.claimNo)}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy-900"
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
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-navy-900">No matching warranty claims</h3>
        <p className="mt-1 max-w-md text-sm text-slate-500">
          No claims matched
          {searchQuery.trim() ? (
            <>
              {' '}
              query <span className="font-mono font-semibold text-slate-700">"{searchQuery}"</span>
            </>
          ) : null}
          {statusFilter !== 'All' ? (
            <>
              {' '}
              with status <span className="font-semibold text-slate-700">{statusFilter}</span>
            </>
          ) : null}
          .
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {searchQuery.trim() && (
            <button
              type="button"
              onClick={onClearSearch}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Clear Search
            </button>
          )}
          <button
            type="button"
            onClick={onClearFilters}
            className="rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800"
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
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-4 py-3.5">Claim Number</th>
              <th className="px-4 py-3.5">Battery Serial Number</th>
              <th className="px-4 py-3.5">Battery Model</th>
              <th className="px-4 py-3.5">City</th>
              <th className="px-4 py-3.5">Claim Date</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {claims.map((claim) => (
              <tr
                key={claim.claimNo}
                className="transition-colors hover:bg-slate-50/90"
              >
                <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-navy-900">
                  <button
                    type="button"
                    onClick={() => onSelectClaim(claim.claimNo)}
                    className="hover:text-megamp-orange hover:underline"
                  >
                    {claim.claimNo}
                  </button>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-700">
                  {claim.serial}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-800">
                  {claim.model}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">{claim.city}</td>
                <td className="whitespace-nowrap px-4 py-3.5 tabular-nums text-slate-600">
                  {claim.date}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  <StatusBadge status={claim.status} />
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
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
      <div className="divide-y divide-slate-200 md:hidden">
        {claims.map((claim) => (
          <div key={claim.claimNo} className="space-y-3 bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <button
                  type="button"
                  onClick={() => onSelectClaim(claim.claimNo)}
                  className="font-mono text-sm font-bold text-navy-900 hover:text-megamp-orange"
                >
                  {claim.claimNo}
                </button>
                <div className="mt-0.5 font-mono text-xs text-slate-500">{claim.serial}</div>
              </div>
              <StatusBadge status={claim.status} />
            </div>

            <dl className="grid grid-cols-2 gap-2 rounded-lg bg-slate-50 p-3 text-xs">
              <div>
                <dt className="text-slate-500">Model</dt>
                <dd className="font-semibold text-slate-800">{claim.model}</dd>
              </div>
              <div>
                <dt className="text-slate-500">City</dt>
                <dd className="font-semibold text-slate-800">{claim.city}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-slate-500">Claim Date</dt>
                <dd className="font-medium tabular-nums text-slate-700">{claim.date}</dd>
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
