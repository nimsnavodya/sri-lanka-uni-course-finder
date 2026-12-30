import { lazy, Suspense, useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { AlertCircle, Bookmark, Info } from 'lucide-react';
import handbookData from '../data/handbookData.json';
import { matchCourses } from '../utils/matcher.js';
import Header from './Header.jsx';
import SearchForm from './SearchForm.jsx';
import StatsSummary from './StatsSummary.jsx';
import FilterBar from './FilterBar.jsx';
import CourseCard, { formatMargin } from './CourseCard.jsx';

const CourseDetailModal = lazy(() => import('./CourseDetailModal.jsx'));
const PreferenceDrawer = lazy(() => import('./PreferenceDrawer.jsx'));

const STORAGE_SHORTLIST = 'uni_finder_shortlist_v1';

export default function FinderPage({ darkMode, onToggleDark, onGoHome }) {
  const { districts, courses, metadata } = handbookData;

  const [shortlistIds, setShortlistIds] = useState(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_SHORTLIST) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [district, setDistrict] = useState('');
  const [stream, setStream] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [zScoreInput, setZScoreInput] = useState('');

  const [activeTab, setActiveTab] = useState('eligible');
  const [borderlineMargin, setBorderlineMargin] = useState(0.1);
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [universityFilter, setUniversityFilter] = useState('');
  const [sortBy, setSortBy] = useState('cutoff-desc');
  const [viewMode, setViewMode] = useState('table');
  const [flags, setFlags] = useState({
    allIslandOnly: false,
    aptitudeOnly: false,
    hideAptitude: false,
    multiStreamOnly: false,
  });

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SHORTLIST, JSON.stringify(shortlistIds));
    } catch {
      // ignore
    }
  }, [shortlistIds]);

  const { parsedZScore, zScoreError } = useMemo(() => {
    const trimmed = zScoreInput.trim();
    if (trimmed === '') return { parsedZScore: null, zScoreError: null };
    const n = Number(trimmed);
    if (!Number.isFinite(n)) return { parsedZScore: null, zScoreError: 'Enter a valid number.' };
    if (n < -3 || n > 4) return { parsedZScore: null, zScoreError: 'Z-score should be between -3.0000 and 4.0000.' };
    return { parsedZScore: n, zScoreError: null };
  }, [zScoreInput]);

  const hasZScore = parsedZScore !== null;
  const hasSelection = Boolean(district && stream);

  const matched = useMemo(
    () =>
      matchCourses({
        courses,
        district,
        stream,
        selectedSubjects: selectedSubjects.length === 3 ? selectedSubjects : [],
        zScore: parsedZScore,
        borderlineMargin,
      }),
    [courses, district, stream, selectedSubjects, parsedZScore, borderlineMargin],
  );

  const effectiveTab = !hasZScore && (activeTab === 'eligible' || activeTab === 'borderline')
    ? 'all'
    : activeTab;

  const activeList = useMemo(() => {
    if (effectiveTab === 'eligible') return matched.eligible;
    if (effectiveTab === 'borderline') return matched.borderline;
    if (effectiveTab === 'nqc') return matched.nqc;
    return matched.all;
  }, [effectiveTab, matched]);

  const universities = useMemo(
    () => [...new Set(activeList.map((c) => c.university))].sort((a, b) => a.localeCompare(b)),
    [activeList],
  );

  const displayedCourses = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    const filtered = activeList.filter((c) => {
      if (universityFilter && c.university !== universityFilter) return false;
      if (flags.allIslandOnly && !c.isAllIsland) return false;
      if (flags.aptitudeOnly && !c.hasAptitudeTest) return false;
      if (flags.hideAptitude && c.hasAptitudeTest) return false;
      if (flags.multiStreamOnly && !c.isMultiStream) return false;
      if (q) {
        const hay = `${c.courseName} ${c.university} ${c.uniCode} ${c.courseCode}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'university-asc') return a.university.localeCompare(b.university) || a.courseName.localeCompare(b.courseName);
      if (sortBy === 'course-asc') return a.courseName.localeCompare(b.courseName) || a.university.localeCompare(b.university);
      if (sortBy === 'margin-desc') {
        const am = a.margin ?? -999;
        const bm = b.margin ?? -999;
        return bm - am;
      }
      const ac = a.isNqc ? (sortBy === 'cutoff-asc' ? 999 : -999) : a.cutoff;
      const bc = b.isNqc ? (sortBy === 'cutoff-asc' ? 999 : -999) : b.cutoff;
      return sortBy === 'cutoff-asc' ? ac - bc : bc - ac;
    });
    return sorted;
  }, [activeList, deferredSearchQuery, universityFilter, flags, sortBy]);

  const shortlistSet = useMemo(() => new Set(shortlistIds), [shortlistIds]);

  const shortlistCourses = useMemo(() => {
    const byId = new Map(courses.map((c) => [c.id, c]));
    return shortlistIds.map((id) => byId.get(id)).filter(Boolean);
  }, [courses, shortlistIds]);

  const toggleSave = useCallback((courseId) => {
    setShortlistIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId],
    );
  }, []);

  const openDetail = useCallback((course) => {
    setSelectedCourse(course);
  }, []);

  const moveShortlist = useCallback((index, delta) => {
    setShortlistIds((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }, []);

  const handleStreamChange = useCallback((newStream) => {
    setStream(newStream);
    setSelectedSubjects([]);
    setUniversityFilter('');
  }, []);

  const handleToggleFlag = useCallback((key) => {
    setFlags((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (key === 'aptitudeOnly' && next.aptitudeOnly) next.hideAptitude = false;
      if (key === 'hideAptitude' && next.hideAptitude) next.aptitudeOnly = false;
      return next;
    });
  }, []);

  const handleSetAptitudeMode = useCallback((mode) => {
    setFlags((prev) => ({
      ...prev,
      aptitudeOnly: mode === 'only',
      hideAptitude: mode === 'hide',
    }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setUniversityFilter('');
    setFlags({
      allIslandOnly: false,
      aptitudeOnly: false,
      hideAptitude: false,
      multiStreamOnly: false,
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <Header
        darkMode={darkMode}
        onToggleDark={onToggleDark}
        shortlistCount={shortlistCourses.length}
        onOpenShortlist={() => setDrawerOpen(true)}
        onGoHome={onGoHome}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-4 px-3.5 py-4 sm:space-y-6 sm:px-6 sm:py-6 lg:px-8">
        <SearchForm
          districts={districts}
          district={district}
          onDistrictChange={setDistrict}
          stream={stream}
          onStreamChange={handleStreamChange}
          selectedSubjects={selectedSubjects}
          onSubjectsChange={setSelectedSubjects}
          zScoreInput={zScoreInput}
          onZScoreChange={setZScoreInput}
          zScoreError={zScoreError}
        />

        {/* Guidance Disclaimer Strip */}
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
          <p className="leading-relaxed">
            <span className="font-bold">Guidance Only:</span> {metadata.disclaimer} Source: UGC Student Handbook
            Academic Year 2025/2026 (Section 9 cut-offs: {metadata.cutoffYear}).
          </p>
        </div>

        {hasSelection && (
          <>
            <StatsSummary stats={matched.stats} hasZScore={hasZScore} />

            <FilterBar
              activeTab={effectiveTab}
              onTabChange={setActiveTab}
              counts={{
                eligible: matched.eligible.length,
                borderline: matched.borderline.length,
                nqc: matched.nqc.length,
                all: matched.all.length,
              }}
              hasZScore={hasZScore}
              borderlineMargin={borderlineMargin}
              onMarginChange={setBorderlineMargin}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              universityFilter={universityFilter}
              onUniversityChange={setUniversityFilter}
              universities={universities}
              flags={flags}
              onToggleFlag={handleToggleFlag}
              onSetAptitudeMode={handleSetAptitudeMode}
              onResetFilters={handleResetFilters}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />

            {/* Active Results Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
              <p>
                Showing <span className="font-bold text-stone-900 tabular-nums dark:text-stone-100">{displayedCourses.length}</span>{' '}
                {displayedCourses.length === 1 ? 'course' : 'courses'} for{' '}
                <span className="font-semibold text-stone-700 dark:text-stone-300">{district}</span> &bull;{' '}
                <span className="font-semibold text-stone-700 dark:text-stone-300">{stream}</span>
                {selectedSubjects.length === 3 && (
                  <>
                    {' '}
                    &bull; <span className="font-semibold text-emerald-700 dark:text-emerald-400">{selectedSubjects.join(' + ')}</span>
                  </>
                )}
              </p>
              {(searchQuery || universityFilter || Object.values(flags).some(Boolean)) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="font-semibold text-red-800 hover:underline dark:text-red-400"
                >
                  Reset filters
                </button>
              )}
            </div>

            {/* Results */}
            {displayedCourses.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center dark:border-stone-700 dark:bg-stone-900">
                <Info className="mx-auto h-8 w-8 text-stone-400" />
                <h3 className="mt-3 text-base font-bold text-stone-900 dark:text-stone-100">
                  No matching courses found
                </h3>
                <p className="mx-auto mt-1 max-w-md text-xs text-stone-500 sm:text-sm dark:text-stone-400">
                  {effectiveTab === 'eligible'
                    ? `Try checking the "+${borderlineMargin.toFixed(2)}" tab, widening the margin, or verifying your selected 3 subjects.`
                    : 'Try clearing your search or filter chips to see more courses.'}
                </p>
                {effectiveTab === 'eligible' && matched.borderline.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('borderline')}
                    className="mt-4 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700"
                  >
                    View {matched.borderline.length} (+{borderlineMargin.toFixed(2)}) Courses
                  </button>
                )}
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {displayedCourses.map((course) => (
                  <div key={course.id} className="cv-auto">
                    <CourseCard
                      course={course}
                      zScore={parsedZScore}
                      isSaved={shortlistSet.has(course.id)}
                      onToggleSave={toggleSave}
                      onOpenDetail={openDetail}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs dark:border-stone-800 dark:bg-stone-900">
                {/* Mobile Compact List (zero horizontal scroll) */}
                <ul className="divide-y divide-stone-100 md:hidden dark:divide-stone-800">
                  {displayedCourses.map((course) => (
                    <li
                      key={course.id}
                      onClick={() => openDetail(course)}
                      className="cv-auto flex cursor-pointer items-start justify-between gap-3 px-3.5 py-3 transition active:bg-red-50/60 dark:active:bg-stone-800/70"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold leading-snug text-stone-900 dark:text-stone-100">
                          {course.courseName}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <span className="font-mono-code rounded-md bg-stone-100 px-1.5 py-0.5 text-[11px] font-bold text-stone-800 dark:bg-stone-800 dark:text-stone-200">
                            {course.uniCode}
                          </span>
                          {course.isAllIsland && (
                            <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                              All-Island *
                            </span>
                          )}
                          {course.hasAptitudeTest && (
                            <span className="rounded bg-purple-50 px-1.5 py-0.5 text-[10px] font-bold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
                              Aptitude #
                            </span>
                          )}
                          {course.olRequirements && (
                            <span className="rounded bg-orange-50 px-1.5 py-0.5 text-[10px] font-bold text-orange-700 dark:bg-orange-950/60 dark:text-orange-300">
                              O/L
                            </span>
                          )}
                          {course.isMultiStream && (
                            <span className="rounded bg-sky-50 px-1.5 py-0.5 text-[10px] font-bold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                              Multi
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                          {course.university}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <span
                          className={`font-mono-code text-base font-extrabold leading-tight ${
                            course.isNqc
                              ? 'text-stone-400'
                              : course.status === 'eligible'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : course.status === 'borderline'
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : 'text-stone-900 dark:text-stone-100'
                          }`}
                        >
                          {course.isNqc ? 'NQC' : course.cutoff.toFixed(4)}
                        </span>
                        {hasZScore && !course.isNqc && (
                          <span
                            className={`font-mono-code rounded px-1.5 py-0.5 text-[11px] font-bold ${
                              course.status === 'eligible'
                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                                : course.status === 'borderline'
                                  ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400'
                                  : 'bg-stone-100 text-stone-500 dark:bg-stone-800 dark:text-stone-400'
                            }`}
                          >
                            {formatMargin(course.margin)}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSave(course.id);
                          }}
                          aria-label={shortlistSet.has(course.id) ? 'Remove from list' : 'Save to list'}
                          className={`mt-0.5 rounded-lg p-1.5 transition ${
                            shortlistSet.has(course.id)
                              ? 'bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-400'
                              : 'text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200'
                          }`}
                        >
                          <Bookmark className={`h-4 w-4 ${shortlistSet.has(course.id) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Desktop Table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-stone-200 bg-stone-50 text-[11px] font-bold tracking-wide text-stone-600 uppercase dark:border-stone-800 dark:bg-stone-950 dark:text-stone-400">
                      <tr>
                        <th className="px-4 py-3">Uni-Code</th>
                        <th className="px-4 py-3">Course of Study</th>
                        <th className="px-4 py-3">University</th>
                        <th className="px-4 py-3 text-right">Cutoff</th>
                        {hasZScore && <th className="px-4 py-3 text-right">Margin</th>}
                        <th className="px-4 py-3">Flags</th>
                        <th className="px-4 py-3 text-right">Save</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                      {displayedCourses.map((course) => (
                        <tr
                          key={course.id}
                          onClick={() => openDetail(course)}
                          className="cv-auto cursor-pointer transition hover:bg-red-50/40 dark:hover:bg-stone-800/60"
                        >
                          <td className="font-mono-code whitespace-nowrap px-4 py-3 font-bold text-stone-800 dark:text-stone-200">
                            {course.uniCode}
                          </td>
                          <td className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100">
                            {course.courseName}
                          </td>
                          <td className="px-4 py-3 text-stone-600 dark:text-stone-400">
                            {course.university}
                          </td>
                          <td
                            className={`font-mono-code whitespace-nowrap px-4 py-3 text-right font-bold ${
                              course.isNqc
                                ? 'text-stone-400'
                                : course.status === 'eligible'
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : course.status === 'borderline'
                                    ? 'text-amber-700 dark:text-amber-400'
                                    : 'text-stone-900 dark:text-stone-100'
                            }`}
                          >
                            {course.isNqc ? 'NQC' : course.cutoff.toFixed(4)}
                          </td>
                          {hasZScore && (
                            <td className="font-mono-code whitespace-nowrap px-4 py-3 text-right text-xs font-semibold">
                              {course.isNqc ? (
                                <span className="text-stone-400">&mdash;</span>
                              ) : (
                                <span
                                  className={
                                    course.status === 'eligible'
                                      ? 'text-emerald-700 dark:text-emerald-400'
                                      : course.status === 'borderline'
                                        ? 'text-amber-700 dark:text-amber-400'
                                        : 'text-stone-500'
                                  }
                                >
                                  {formatMargin(course.margin)}
                                </span>
                              )}
                            </td>
                          )}
                          <td className="whitespace-nowrap px-4 py-3">
                            <div className="flex gap-1">
                              {course.isAllIsland && (
                                <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                                  *
                                </span>
                              )}
                              {course.hasAptitudeTest && (
                                <span className="rounded bg-purple-50 px-1.5 py-0.5 text-[10px] font-bold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
                                  #
                                </span>
                              )}
                              {course.olRequirements && (
                                <span className="rounded bg-orange-50 px-1.5 py-0.5 text-[10px] font-bold text-orange-700 dark:bg-orange-950/60 dark:text-orange-300">
                                  O/L
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSave(course.id);
                              }}
                              aria-label={shortlistSet.has(course.id) ? 'Remove from list' : 'Save to list'}
                              className={`rounded-lg p-1.5 ${
                                shortlistSet.has(course.id)
                                  ? 'text-red-800 dark:text-red-400'
                                  : 'text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'
                              }`}
                            >
                              <Bookmark className={`h-4 w-4 ${shortlistSet.has(course.id) ? 'fill-current' : ''}`} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}

      </main>

      <footer className="no-print mt-12 border-t border-stone-200 bg-white py-6 text-center text-xs text-stone-500 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-400">
        <div className="mx-auto max-w-7xl space-y-1 px-4">
          <p>
            Data extracted from the official <span className="font-semibold">UGC Sri Lanka Student Handbook (Academic Year 2025/2026)</span> &bull; Independent guidance tool &mdash; not affiliated with UGC.
          </p>
          <p>
            <span className="font-semibold">*</span> 100% All-Island Merit &bull;{' '}
            <span className="font-semibold">#</span> Practical / Aptitude Test Required &bull;{' '}
            <span className="font-semibold">NQC</span> No Qualified Candidates
          </p>
          <nav aria-label="Site information" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-0.5">
            <a href="/universities/" className="transition hover:text-stone-900 hover:underline dark:hover:text-stone-200">
              Universities
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href="/streams/" className="transition hover:text-stone-900 hover:underline dark:hover:text-stone-200">
              A/L Streams
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href="/districts/" className="transition hover:text-stone-900 hover:underline dark:hover:text-stone-200">
              Districts
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href="/courses/" className="transition hover:text-stone-900 hover:underline dark:hover:text-stone-200">
              Courses
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href="/about/" className="transition hover:text-stone-900 hover:underline dark:hover:text-stone-200">
              About
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href="/privacy/" className="transition hover:text-stone-900 hover:underline dark:hover:text-stone-200">
              Privacy Policy
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href="/terms/" className="transition hover:text-stone-900 hover:underline dark:hover:text-stone-200">
              Terms &amp; Disclaimer
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href="/contact/" className="transition hover:text-stone-900 hover:underline dark:hover:text-stone-200">
              Contact
            </a>
          </nav>
        </div>
      </footer>

      {selectedCourse && (
        <Suspense fallback={null}>
          <CourseDetailModal
            course={selectedCourse}
            districts={districts}
            selectedDistrict={district}
            zScore={parsedZScore}
            isSaved={shortlistSet.has(selectedCourse.id)}
            onToggleSave={toggleSave}
            onClose={() => setSelectedCourse(null)}
          />
        </Suspense>
      )}

      {drawerOpen && (
        <Suspense fallback={null}>
          <PreferenceDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            shortlist={shortlistCourses}
            district={district}
            stream={stream}
            selectedSubjects={selectedSubjects}
            zScore={parsedZScore}
            borderlineMargin={borderlineMargin}
            metadata={metadata}
            onRemove={toggleSave}
            onMove={moveShortlist}
            onClear={() => setShortlistIds([])}
            onSelectCourse={openDetail}
          />
        </Suspense>
      )}
    </div>
  );
}
