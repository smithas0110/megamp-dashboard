import { AlertTriangle, CheckCircle2, X, XCircle } from 'lucide-react';
import type { PendingTransition } from '../../types/claim';

interface TransitionConfirmModalProps {
  pendingTransition: PendingTransition | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export function TransitionConfirmModal({
  pendingTransition,
  onConfirm,
  onCancel,
}: TransitionConfirmModalProps) {
  if (!pendingTransition) {
    return null;
  }

  const { claim, nextStatus } = pendingTransition;
  const isApprove = nextStatus === 'Approved';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-transition-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                isApprove
                  ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300'
                  : 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300'
              }`}
            >
              {isApprove ? (
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              ) : (
                <XCircle className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2
                id="confirm-transition-title"
                className="text-base font-bold text-navy-900 dark:text-white"
              >
                Confirm Claim {isApprove ? 'Approval' : 'Rejection'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Final terminal decision</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="Close confirmation dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-800/70">
          <div className="grid grid-cols-2 gap-y-2">
            <div>
              <span className="text-slate-500 dark:text-slate-400">Claim No:</span>{' '}
              <span className="font-mono font-semibold text-navy-900 dark:text-white">
                {claim.claimNo}
              </span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Model:</span>{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-200">{claim.model}</span>
            </div>
            <div className="col-span-2">
              <span className="text-slate-500 dark:text-slate-400">Serial:</span>{' '}
              <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                {claim.serial}
              </span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">City:</span>{' '}
              <span className="font-medium text-slate-800 dark:text-slate-200">{claim.city}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Date:</span>{' '}
              <span className="font-medium text-slate-800 dark:text-slate-200">{claim.date}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <span>
            Once marked <strong>{nextStatus}</strong>, this claim is locked and cannot be modified
            further.
          </span>
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors ${
              isApprove
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-rose-600 hover:bg-rose-700'
            }`}
          >
            Confirm {isApprove ? 'Approval' : 'Rejection'}
          </button>
        </div>
      </div>
    </div>
  );
}
