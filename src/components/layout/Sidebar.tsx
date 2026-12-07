import {
  BatteryCharging,
  CheckCircle2,
  ClipboardList,
  Clock,
  Info,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import type { ClaimSummaryCounts, FilterStatus } from '../../types/claim';

interface SidebarProps {
  summaryCounts: ClaimSummaryCounts;
  statusFilter: FilterStatus;
  onSelectStatusFilter: (status: FilterStatus) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const QUEUE_ITEMS: {
  label: string;
  filter: FilterStatus;
  icon: typeof ClipboardList;
  countKey: keyof ClaimSummaryCounts;
}[] = [
  { label: 'All Claims', filter: 'All', icon: ClipboardList, countKey: 'total' },
  { label: 'New Queue', filter: 'New', icon: Clock, countKey: 'New' },
  { label: 'In Inspection', filter: 'Inspection', icon: Search, countKey: 'Inspection' },
  { label: 'Approved', filter: 'Approved', icon: CheckCircle2, countKey: 'Approved' },
  { label: 'Rejected', filter: 'Rejected', icon: XCircle, countKey: 'Rejected' },
];

export function Sidebar({
  summaryCounts,
  statusFilter,
  onSelectStatusFilter,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleSelect = (filter: FilterStatus) => {
    onSelectStatusFilter(filter);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col bg-navy-900 text-slate-100">
      <div className="flex items-center justify-between border-b border-navy-800 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-megamp-orange text-white shadow-sm">
            <BatteryCharging className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <div className="text-base font-bold tracking-tight text-white">MEGAMP</div>
            <div className="text-xs font-medium text-slate-300">Warranty Operations</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-md p-1.5 text-slate-300 hover:bg-navy-800 hover:text-white lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Claims Queues
        </div>
        <nav className="space-y-1" aria-label="Claim status queues">
          {QUEUE_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = statusFilter === item.filter;
            return (
              <button
                key={item.filter}
                type="button"
                onClick={() => handleSelect(item.filter)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-megamp-orange text-white shadow-sm'
                    : 'text-slate-300 hover:bg-navy-800 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${
                    isActive ? 'bg-white/20 text-white' : 'bg-navy-800 text-slate-300'
                  }`}
                >
                  {summaryCounts[item.countKey]}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="mt-8 rounded-xl border border-navy-800 bg-navy-950/60 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-megamp-orange">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Claim Workflow</span>
          </div>
          <ol className="mt-3 space-y-2 text-xs text-slate-300">
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              <span>1. New &rarr; Inspection</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span>2. Inspection &rarr; Approved / Rejected</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-slate-400" />
              <span>3. Approved &amp; Rejected are locked</span>
            </li>
          </ol>
        </div>
      </div>

      <div className="border-t border-navy-800 px-5 py-4 text-xs text-slate-400">
        <div className="font-medium text-slate-200">Demonstration Environment</div>
        <div className="mt-0.5">Local sample data persisted in browser storage.</div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-72 max-w-[85vw] shrink-0 shadow-xl">{navContent}</aside>
        </div>
      )}
    </>
  );
}
