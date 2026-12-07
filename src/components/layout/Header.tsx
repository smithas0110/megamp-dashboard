import { Database, Menu, RotateCcw } from 'lucide-react';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  onResetDemoData: () => void;
}

export function Header({ onOpenMobileMenu, onResetDemoData }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-navy-900 sm:text-xl">
              Battery Warranty Claims Dashboard
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Review, inspect, and resolve Megamp warranty claims across service centers
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-megamp-orangeLight px-3 py-1 text-xs font-semibold text-orange-800"
            title="This dashboard uses 15 fictional demonstration records stored locally in your browser."
          >
            <Database className="h-3.5 w-3.5 text-megamp-orange" aria-hidden="true" />
            <span>Demo Dataset (15 Claims)</span>
          </span>

          <button
            type="button"
            onClick={onResetDemoData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-navy-700 hover:bg-slate-50 hover:text-navy-900 sm:text-sm"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </div>
    </header>
  );
}
