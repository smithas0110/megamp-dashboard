import { CheckCircle2, ClipboardList, Clock, Search, XCircle } from 'lucide-react';
import type { ClaimSummaryCounts, FilterStatus } from '../../types/claim';

interface SummaryCardsProps {
  counts: ClaimSummaryCounts;
  activeFilter: FilterStatus;
  onSelectFilter: (status: FilterStatus) => void;
}

interface CardConfig {
  label: string;
  filter: FilterStatus;
  countKey: keyof ClaimSummaryCounts;
  icon: typeof ClipboardList;
  accentBar: string;
  iconBox: string;
  activeRing: string;
  subtitle: string;
}

const CARD_CONFIGS: CardConfig[] = [
  {
    label: 'Total Claims',
    filter: 'All',
    countKey: 'total',
    icon: ClipboardList,
    accentBar: 'bg-navy-900 dark:bg-sky-400',
    iconBox: 'bg-slate-100 text-navy-900 dark:bg-slate-800 dark:text-slate-200',
    activeRing:
      'ring-2 ring-navy-900 border-navy-900 dark:ring-megamp-orange dark:border-megamp-orange',
    subtitle: 'Show all claims',
  },
  {
    label: 'New',
    filter: 'New',
    countKey: 'New',
    icon: Clock,
    accentBar: 'bg-sky-500',
    iconBox: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
    activeRing: 'ring-2 ring-sky-500 border-sky-500',
    subtitle: 'Awaiting inspection',
  },
  {
    label: 'Inspection',
    filter: 'Inspection',
    countKey: 'Inspection',
    icon: Search,
    accentBar: 'bg-megamp-orange',
    iconBox: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    activeRing: 'ring-2 ring-megamp-orange border-megamp-orange',
    subtitle: 'Under technical review',
  },
  {
    label: 'Approved',
    filter: 'Approved',
    countKey: 'Approved',
    icon: CheckCircle2,
    accentBar: 'bg-emerald-600',
    iconBox: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    activeRing: 'ring-2 ring-emerald-600 border-emerald-600',
    subtitle: 'Replacement approved',
  },
  {
    label: 'Rejected',
    filter: 'Rejected',
    countKey: 'Rejected',
    icon: XCircle,
    accentBar: 'bg-rose-600',
    iconBox: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    activeRing: 'ring-2 ring-rose-600 border-rose-600',
    subtitle: 'Out-of-warranty / declined',
  },
];

export function SummaryCards({ counts, activeFilter, onSelectFilter }: SummaryCardsProps) {
  return (
    <section aria-label="Claims summary">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {CARD_CONFIGS.map((card) => {
          const Icon = card.icon;
          const isActive = activeFilter === card.filter;
          const value = counts[card.countKey];

          return (
            <button
              key={card.filter}
              type="button"
              onClick={() => onSelectFilter(card.filter)}
              aria-pressed={isActive}
              className={`group relative overflow-hidden rounded-xl border bg-white p-4 text-left shadow-sm transition-all hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-megamp-orange dark:bg-slate-900 ${
                isActive
                  ? card.activeRing
                  : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
              }`}
            >
              <span className={`absolute inset-x-0 top-0 h-1 ${card.accentBar}`} />
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {card.label}
                  </div>
                  <div className="mt-1.5 text-2xl font-bold tabular-nums text-navy-900 dark:text-white sm:text-3xl">
                    {value}
                  </div>
                </div>
                <div className={`rounded-lg p-2 ${card.iconBox}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="truncate">{card.subtitle}</span>
                {isActive && (
                  <span className="ml-2 shrink-0 font-semibold text-navy-900 dark:text-megamp-orange">
                    Active
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
