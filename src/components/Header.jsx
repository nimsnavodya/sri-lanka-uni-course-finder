import { Bookmark, GraduationCap, Moon, Sun } from 'lucide-react';

export default function Header({ darkMode, onToggleDark, shortlistCount, onOpenShortlist, onGoHome }) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onGoHome}
          title="Back to overview"
          className="flex cursor-pointer items-center gap-3 rounded-xl text-left transition hover:opacity-85 focus:ring-2 focus:ring-red-700/30 focus:outline-none"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-800 to-red-950 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-stone-900 sm:text-lg dark:text-stone-50">
              Sri Lanka Uni Course Finder
            </h1>
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              UGC Handbook 2025/2026 &bull; Cutoffs: 2024/2025
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenShortlist}
            className="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 shadow-xs transition hover:border-red-300 hover:bg-red-50 hover:text-red-900 sm:text-sm dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-red-700 dark:hover:bg-red-950/40 dark:hover:text-red-200"
          >
            <Bookmark className="h-4 w-4 text-red-800 dark:text-red-400" />
            <span className="hidden sm:inline">My List</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-800 px-1.5 text-[11px] font-bold text-white tabular-nums dark:bg-red-700">
              {shortlistCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 shadow-xs transition hover:bg-stone-100 hover:text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
