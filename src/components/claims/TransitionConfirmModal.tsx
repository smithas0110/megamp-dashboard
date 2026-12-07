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
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                isApprove ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
              }`}
            >
              {isApprove ? (
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              ) : (
                <XCircle className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2 id="confirm-transition-title" className="text-base font-bold text-navy-900">
                Confirm Claim {isApprove ? 'Approval' : 'Rejection'}
              </h2>
              <p className="text-xs text-slate-500">Final terminal decision</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close confirmation dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
          <div className="grid grid-cols-2 gap-y-2">
            <div>
              <span className="text-slate-500">Claim No:</span>{' '}
              <span className="font-mono font-semibold text-navy-900">{claim.claimNo}</span>
            </div>
            <div>
              <span className="text-slate-500">Model:</span>{' '}
              <span className="font-semibold text-slate-800">{claim.model}</span>
            </div>
            <div className="col-span-2">
              <span className="text-slate-500">Serial:</span>{' '}
              <span className="font-mono font-medium text-slate-800">{claim.serial}</span>
            </div>
            <div>
              <span className="text-slate-500">City:</span>{' '}
              <span className="font-medium text-slate-800">{claim.city}</span>
            </div>
            <div>
              <span className="text-slate-500">Date:</span>{' '}
              <span className="font-medium text-slate-800">{claim.date}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
          <span>
            Once marked <strong>{nextStatus}</strong>, this claim is locked and cannot be modified
            further.
          </span>
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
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
