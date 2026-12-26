import { ArrowUpDown, LayoutGrid, List, Search, X } from 'lucide-react';

const MARGIN_OPTIONS = [0.05, 0.1, 0.2];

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
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
}) {
  const tabs = [
    { id: 'eligible', label: 'Eligible', count: hasZScore ? counts.eligible : null, tone: 'emerald' },
    { id: 'borderline', label: 'Close / Borderline', count: hasZScore ? counts.borderline : null, tone: 'amber' },
    { id: 'nqc', label: 'NQC in District', count: counts.nqc, tone: 'stone' },
    { id: 'all', label: 'All Stream Courses', count: counts.all, tone: 'red' },
  ];

  const chipList = [
    { key: 'allIslandOnly', label: 'All-Island (*)' },
    { key: 'aptitudeOnly', label: 'Aptitude Test (#)' },
    { key: 'hideAptitude', label: 'Hide Aptitude Test' },
    { key: 'multiStreamOnly', label: 'Multi-Stream' },
  ];

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
      {/* Category tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3 dark:border-stone-800">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Result categories">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'bg-red-800 text-white shadow-xs dark:bg-red-700'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <span
                    className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-stone-600 dark:bg-stone-900 dark:text-stone-300'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Borderline margin selector */}
        {activeTab === 'borderline' && (
          <div className="flex items-center gap-1.5 text-xs">
            <span className="font-medium text-stone-500 dark:text-stone-400">Margin:</span>
            {MARGIN_OPTIONS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onMarginChange(m)}
                className={`rounded-lg px-2 py-1 font-mono-code text-xs font-semibold transition ${
                  borderlineMargin === m
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-900/50'
                }`}
              >
                +{m.toFixed(2)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Controls row */}
      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search course, uni, or Uni-Code..."
            className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pr-8 pl-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-red-700 focus:bg-white focus:ring-2 focus:ring-red-700/15 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-red-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="md:col-span-3">
          <select
            value={universityFilter}
            onChange={(e) => onUniversityChange(e.target.value)}
            aria-label="Filter by university"
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-900 focus:border-red-700 focus:bg-white focus:ring-2 focus:ring-red-700/15 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-red-500"
          >
            <option value="">All Universities ({universities.length})</option>
            {universities.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 md:col-span-4">
          <div className="relative flex-1">
            <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sort courses"
              className="w-full truncate rounded-xl border border-stone-200 bg-stone-50 py-2 pr-2 pl-8 text-sm text-stone-900 focus:border-red-700 focus:bg-white focus:ring-2 focus:ring-red-700/15 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-red-500"
            >
              <option value="cutoff-desc">Cutoff: High &rarr; Low</option>
              <option value="cutoff-asc">Cutoff: Low &rarr; High</option>
              <option value="margin-desc">Margin: High &rarr; Low</option>
              <option value="university-asc">University (A&ndash;Z)</option>
              <option value="course-asc">Course (A&ndash;Z)</option>
            </select>
          </div>

          <div className="inline-flex shrink-0 rounded-xl border border-stone-200 bg-stone-50 p-0.5 dark:border-stone-700 dark:bg-stone-950">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-label="Card grid view"
              className={`rounded-lg p-1.5 transition ${
                viewMode === 'grid'
                  ? 'bg-white text-red-800 shadow-xs dark:bg-stone-800 dark:text-red-400'
                  : 'text-stone-500 hover:text-stone-800 dark:hover:text-stone-200'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('table')}
              aria-label="Compact table view"
              className={`rounded-lg p-1.5 transition ${
                viewMode === 'table'
                  ? 'bg-white text-red-800 shadow-xs dark:bg-stone-800 dark:text-red-400'
                  : 'text-stone-500 hover:text-stone-800 dark:hover:text-stone-200'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick toggle chips */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {chipList.map((chip) => {
          const active = flags[chip.key];
          return (
            <button
              key={chip.key}
              type="button"
              onClick={() => onToggleFlag(chip.key)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                active
                  ? 'border-red-700 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950/60 dark:text-red-200'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
