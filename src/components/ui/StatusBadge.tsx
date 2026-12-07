import { CheckCircle2, Clock, Search, XCircle } from 'lucide-react';
import type { ClaimStatus } from '../../types/claim';

interface StatusBadgeProps {
  status: ClaimStatus;
}

const STATUS_STYLES: Record<
  ClaimStatus,
  { classes: string; icon: typeof Clock; label: string }
> = {
  New: {
    classes: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: Clock,
    label: 'New',
  },
  Inspection: {
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: Search,
    label: 'Inspection',
  },
  Approved: {
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle2,
    label: 'Approved',
  },
  Rejected: {
    classes: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: XCircle,
    label: 'Rejected',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_STYLES[status];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${config.classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
}
