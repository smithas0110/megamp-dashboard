import { Filter, Search, X } from 'lucide-react';
import type { FilterStatus } from '../../types/claim';
import { CLAIM_STATUSES } from '../../utils/claimWorkflow';

interface ClaimsFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  statusFilter: FilterStatus;
  onStatusFilterChange: (status: FilterStatus) => void;
  onClearFilters: () => void;
  totalCount: number;
  filteredCount: number;
}

const FILTER_OPTIONS: FilterStatus[] = ['All', ...CLAIM_STATUSES];

export function ClaimsFilterBar({
  searchQuery,
  onSearchChange,
  onClearSearch,
  statusFilter,
  onStatusFilterChange,
  onClearFilters,
  totalCount,
  filteredCount,
}: ClaimsFilterBarProps) {
  const hasActiveFilters = searchQuery.trim().length > 0 || statusFilter !== 'All';

  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/70 px-4 py-4 dark:border-slate-800 dark:bg-slate-900/60 sm:px-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by Claim No. (WC-1001) or Serial No..."
            aria-label="Search claims by claim number or battery serial number"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-700/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-megamp-orange dark:focus:ring-megamp-orange/20"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={onClearSearch}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Status:</span>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by claim status">
            {FILTER_OPTIONS.map((option) => {
              const isSelected = statusFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onStatusFilterChange(option)}
                  aria-pressed={isSelected}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-navy-900 text-white shadow-xs dark:bg-megamp-orange'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>
          Showing <strong className="font-semibold text-slate-800 dark:text-slate-200">{filteredCount}</strong> of{' '}
          <strong className="font-semibold text-slate-800 dark:text-slate-200">{totalCount}</strong> claims
          {statusFilter !== 'All' && (
            <>
              {' '}
              in <strong className="font-semibold text-navy-900 dark:text-white">{statusFilter}</strong>
            </>
          )}
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 font-semibold text-megamp-orange hover:text-megamp-orangeHover"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
