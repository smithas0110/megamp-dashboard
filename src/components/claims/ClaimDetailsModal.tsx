import { ArrowRight, Check, Lock, X } from 'lucide-react';
import type { Claim, ClaimStatus } from '../../types/claim';
import { getAllowedNextStatuses, isTerminalStatus } from '../../utils/claimWorkflow';
import { StatusBadge } from '../ui/StatusBadge';

interface ClaimDetailsModalProps {
  claim: Claim | null;
  onClose: () => void;
  onTransitionClick: (claim: Claim, nextStatus: ClaimStatus) => void;
}

export function ClaimDetailsModal({
  claim,
  onClose,
  onTransitionClick,
}: ClaimDetailsModalProps) {
  if (!claim) {
    return null;
  }

  const allowedNext = getAllowedNextStatuses(claim.status);
  const terminal = isTerminalStatus(claim.status);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="claim-details-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2.5">
              <h2
                id="claim-details-title"
                className="font-mono text-lg font-bold text-navy-900 dark:text-white"
              >
                {claim.claimNo}
              </h2>
              <StatusBadge status={claim.status} />
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Megamp Battery Warranty Claim Record
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="Close claim details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/70">
            <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Battery Serial Number
            </dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-navy-900 dark:text-white">
              {claim.serial}
            </dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/70">
            <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Battery Model</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
              {claim.model}
            </dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/70">
            <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Service City</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
              {claim.city}
            </dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/70">
            <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Claim Date</dt>
            <dd className="mt-1 text-sm font-semibold tabular-nums text-slate-800 dark:text-slate-200">
              {claim.date}
            </dd>
          </div>
        </dl>

        <div className="mt-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Workflow Actions
          </div>
          {terminal ? (
            <div className="mt-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>
                This claim is in a terminal state (<strong>{claim.status}</strong>) and cannot be
                modified.
              </span>
            </div>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              {allowedNext.map((nextStatus) => {
                if (nextStatus === 'Inspection') {
                  return (
                    <button
                      key={nextStatus}
                      type="button"
                      onClick={() => onTransitionClick(claim, nextStatus)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
                    >
                      <span>Move to Inspection</span>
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
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Approve Claim</span>
                    </button>
                  );
                }

                return (
                  <button
                    key={nextStatus}
                    type="button"
                    onClick={() => onTransitionClick(claim, nextStatus)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reject Claim</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
