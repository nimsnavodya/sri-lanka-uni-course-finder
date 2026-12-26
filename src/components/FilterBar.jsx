import { useState } from 'react';
import {
  ArrowUpDown,
  Building2,
  ChevronDown,
  ChevronUp,
  Globe,
  Layers,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';

const MARGIN_OPTIONS = [0.05, 0.1, 0.2];
const APTITUDE_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'only', label: 'Only' },
  { id: 'hide', label: 'Hide' },
];

export default function FilterBar({
  activeTab,
  onTabChange,
  counts,
  hasZScore,
  borderlineMargin,
  onMarginChange,
  searchQuery,
  onSearchChange,
  universityFilter,
  onUniversityChange,
  universities,
  flags,
  onToggleFlag,
  onSetAptitudeMode,
  onResetFilters,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
}) {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const tabs = [
    {
      id: 'eligible',
      label: 'Eligible',
      shortLabel: 'Eligible',
      count: hasZScore ? counts.eligible : null,
      dot: 'bg-emerald-500',
    },
    {
      id: 'borderline',
      label: `+${borderlineMargin.toFixed(2)}`,
      shortLabel: `+${borderlineMargin.toFixed(2)}`,
      count: hasZScore ? counts.borderline : null,
      dot: 'bg-amber-500',
    },
    {
      id: 'nqc',
      label: 'NQC in District',
      shortLabel: 'NQC',
      count: counts.nqc,
      dot: 'bg-stone-400 dark:bg-stone-500',
    },
    {
      id: 'all',
      label: 'All Stream Courses',
      shortLabel: 'All Courses',
      count: counts.all,
      dot: 'bg-red-700 dark:bg-red-400',
    },
  ];

  const aptitudeMode = flags.aptitudeOnly ? 'only' : flags.hideAptitude ? 'hide' : 'all';

  const quickFilterCount =
    (flags.allIslandOnly ? 1 : 0) +
    (flags.multiStreamOnly ? 1 : 0) +
    (aptitudeMode !== 'all' ? 1 : 0);

  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) + (universityFilter ? 1 : 0) + quickFilterCount;

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs dark:border-stone-800 dark:bg-stone-900">
      {/* Tier 1: Category Tabs & Layout Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 px-3 py-2.5 md:gap-3 md:px-4 md:py-3 dark:border-stone-800">
        <div
          className="grid w-full grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1 sm:inline-flex sm:w-auto sm:flex-wrap dark:bg-stone-950"
          role="tablist"
          aria-label="Result categories"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`inline-flex items-center justify-between gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition sm:justify-start sm:gap-2 sm:px-3 sm:text-sm ${
                  isActive
                    ? 'bg-red-800 text-white shadow-xs dark:bg-red-700'
                    : 'text-stone-700 hover:bg-white/80 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100'
                }`}
              >
                <span className="inline-flex min-w-0 items-center gap-1.5 sm:gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${isActive ? 'bg-white/80' : tab.dot}`}
                  />
                  <span className="truncate sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </span>
                {tab.count !== null && (
                  <span
                    className={`inline-flex min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-stone-600 shadow-[0_0_0_1px_rgba(0,0,0,0.05)] dark:bg-stone-800 dark:text-stone-300 dark:shadow-none'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-2.5">
          {/* Borderline margin selector */}
          {activeTab === 'borderline' && (
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                Margin
              </span>
              <div className="inline-flex rounded-xl border border-amber-200 bg-amber-50/70 p-0.5 dark:border-amber-900/60 dark:bg-amber-950/40">
                {MARGIN_OPTIONS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onMarginChange(m)}
                    className={`font-mono-code rounded-lg px-2 py-1 text-xs font-semibold transition ${
                      borderlineMargin === m
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'text-amber-800 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/50'
                    }`}
                  >
                    +{m.toFixed(2)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* View mode segmented toggle */}
          <div
            className="ml-auto inline-flex shrink-0 items-center rounded-xl border border-stone-200 bg-stone-100 p-0.5 dark:border-stone-700 dark:bg-stone-950"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-label="Card grid view"
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition sm:py-1.5 ${
                viewMode === 'grid'
                  ? 'bg-white text-red-800 shadow-xs dark:bg-stone-800 dark:text-red-400'
                  : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('table')}
              aria-label="Compact table view"
              aria-pressed={viewMode === 'table'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition sm:py-1.5 ${
                viewMode === 'table'
                  ? 'bg-white text-red-800 shadow-xs dark:bg-stone-800 dark:text-red-400'
                  : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>Table</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Compact 2-Col Mobile / 12-Col Desktop Search, University & Sort */}
      <div className="grid grid-cols-2 gap-2 px-3 py-2.5 md:grid-cols-12 md:gap-3.5 md:px-4 md:py-3.5">
        <div className="col-span-2 md:col-span-5">
          <label
            htmlFor="filter-search"
            className="sr-only text-[11px] font-bold tracking-wider text-stone-500 uppercase md:not-sr-only md:mb-1.5 md:block dark:text-stone-400"
          >
            Search
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-stone-400 md:left-3 md:h-4 md:w-4" />
            <input
              id="filter-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Course, uni, or Uni-Code..."
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pr-8 pl-8 text-xs text-stone-900 placeholder:text-stone-400 transition focus:border-red-700 focus:bg-white focus:ring-2 focus:ring-red-700/15 focus:outline-none sm:text-sm md:pl-9 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-red-500 dark:focus:bg-stone-900"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-0.5 text-stone-400 transition hover:bg-stone-200 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="col-span-1 md:col-span-4">
          <label
            htmlFor="filter-university"
            className="sr-only text-[11px] font-bold tracking-wider text-stone-500 uppercase md:not-sr-only md:mb-1.5 md:block dark:text-stone-400"
          >
            University
          </label>
          <div className="relative">
            <Building2 className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-stone-400 md:left-3 md:h-4 md:w-4" />
            <select
              id="filter-university"
              value={universityFilter}
              onChange={(e) => onUniversityChange(e.target.value)}
              className="select-clean w-full cursor-pointer appearance-none truncate rounded-xl border border-stone-200 bg-stone-50 py-2 pr-7 pl-7 text-[11.5px] font-medium text-stone-900 transition focus:border-red-700 focus:bg-white focus:ring-2 focus:ring-red-700/15 focus:outline-none sm:text-sm md:pr-9 md:pl-9 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-red-500 dark:focus:bg-stone-900"
            >
              <option value="">All Universities ({universities.length})</option>
              {universities.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400 md:right-3 md:h-4 md:w-4" />
          </div>
        </div>

        <div className="col-span-1 md:col-span-3">
          <label
            htmlFor="filter-sort"
            className="sr-only text-[11px] font-bold tracking-wider text-stone-500 uppercase md:not-sr-only md:mb-1.5 md:block dark:text-stone-400"
          >
            Sort By
          </label>
          <div className="relative">
            <ArrowUpDown className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-stone-400 md:left-3 md:h-4 md:w-4" />
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="select-clean w-full cursor-pointer appearance-none truncate rounded-xl border border-stone-200 bg-stone-50 py-2 pr-7 pl-7 text-[11.5px] font-medium text-stone-900 transition focus:border-red-700 focus:bg-white focus:ring-2 focus:ring-red-700/15 focus:outline-none sm:text-sm md:pr-9 md:pl-9 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-red-500 dark:focus:bg-stone-900"
            >
              <option value="cutoff-desc">Cutoff: High &rarr; Low</option>
              <option value="cutoff-asc">Cutoff: Low &rarr; High</option>
              <option value="margin-desc">Margin: High &rarr; Low</option>
              <option value="university-asc">University (A&ndash;Z)</option>
              <option value="course-asc">Course (A&ndash;Z)</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400 md:right-3 md:h-4 md:w-4" />
          </div>
        </div>
      </div>

      {/* Tier 3: Collapsible Mobile Toggle Row */}
      <div className="flex items-center justify-between border-t border-stone-200/80 bg-stone-50/80 px-3 py-2 md:hidden dark:border-stone-800 dark:bg-stone-950/60">
        <button
          type="button"
          onClick={() => setShowMobileFilters((v) => !v)}
          aria-expanded={showMobileFilters}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 dark:text-stone-300"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-stone-500 dark:text-stone-400" />
          <span>Filters</span>
          {quickFilterCount > 0 && (
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-red-800 px-1 text-[10px] font-bold text-white tabular-nums dark:bg-red-700">
              {quickFilterCount}
            </span>
          )}
          {showMobileFilters ? (
            <ChevronUp className="h-3.5 w-3.5 text-stone-400" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
          )}
        </button>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-semibold text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Tier 3: Quick Filters Strip (collapsible on mobile, always shown on desktop) */}
      <div
        className={`${
          showMobileFilters ? 'flex' : 'hidden'
        } flex-wrap items-center justify-between gap-2 border-t border-stone-200/80 bg-stone-50/80 px-3 py-2 md:flex md:gap-3 md:px-4 md:py-2.5 dark:border-stone-800 dark:bg-stone-950/60`}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {/* Micro label (desktop only, mobile uses toggle row above) */}
          <div className="hidden items-center gap-1.5 text-[11px] font-bold tracking-wider text-stone-500 uppercase md:inline-flex dark:text-stone-400">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
          </div>

          <span className="hidden h-4 w-px bg-stone-200 md:block dark:bg-stone-700" aria-hidden="true" />

          {/* Aptitude Test 3-way segmented control */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
              Aptitude (#):
            </span>
            <div
              className="inline-flex rounded-lg border border-stone-200 bg-white p-0.5 dark:border-stone-700 dark:bg-stone-900"
              role="group"
              aria-label="Aptitude test filter"
            >
              {APTITUDE_OPTIONS.map((opt) => {
                const active = aptitudeMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSetAptitudeMode(opt.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-red-800 text-white shadow-xs dark:bg-red-700'
                        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="hidden h-4 w-px bg-stone-200 md:block dark:bg-stone-700" aria-hidden="true" />

          {/* Admission / Stream toggle pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={flags.allIslandOnly}
              onClick={() => onToggleFlag('allIslandOnly')}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                flags.allIslandOnly
                  ? 'border-red-700 bg-red-50 text-red-900 shadow-xs dark:border-red-500 dark:bg-red-950/60 dark:text-red-200'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:bg-stone-100/70 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-200'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>All-Island (*)</span>
            </button>

            <button
              type="button"
              aria-pressed={flags.multiStreamOnly}
              onClick={() => onToggleFlag('multiStreamOnly')}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                flags.multiStreamOnly
                  ? 'border-red-700 bg-red-50 text-red-900 shadow-xs dark:border-red-500 dark:bg-red-950/60 dark:text-red-200'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:bg-stone-100/70 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-200'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Multi-Stream</span>
            </button>
          </div>
        </div>

        {/* Active filter count + Reset (desktop only, mobile uses toggle row above) */}
        {activeFilterCount > 0 && (
          <div className="hidden items-center gap-2 md:flex">
            <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-800 tabular-nums dark:bg-red-950/70 dark:text-red-300">
              {activeFilterCount} active
            </span>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-red-700 dark:hover:bg-red-950/40 dark:hover:text-red-200"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
