import {
  ArrowRight,
  BarChart3,
  BookOpen,
  GraduationCap,
  Moon,
  Sun,
} from 'lucide-react';

export default function LandingPage({
  metadata,
  totalUniversities,
  darkMode,
  onToggleDark,
  onContinue,
}) {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      {/* Minimal Top Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-800 to-red-950 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight text-stone-900 sm:text-lg dark:text-stone-50">
                Sri Lanka Uni Course Finder
              </p>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                UGC Student Handbook 2025/2026
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 shadow-xs transition hover:bg-stone-100 hover:text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Hero Section */}
        <section className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-5xl dark:text-stone-50">
            Sri Lanka State University{' '}
            <span className="text-red-800 dark:text-red-400">Course Finder</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
            <span className="font-bold text-stone-900 dark:text-stone-100">
              2025/2026 UGC Student Handbook
            </span>{' '}
            &amp;{' '}
            <span className="font-bold text-stone-900 dark:text-stone-100">
              2024/2025 Cut-off Z-Scores
            </span>{' '}
            (G.C.E. A/L Examination 2024, after re-scrutiny)
          </p>

          <div className="mt-8 flex flex-col items-center justify-center sm:flex-row">
            <button
              type="button"
              onClick={onContinue}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-red-800 px-8 py-4 text-base font-bold text-white shadow-md shadow-red-950/20 transition hover:bg-red-900 focus:ring-4 focus:ring-red-800/25 focus:outline-none sm:w-auto dark:bg-red-700 dark:hover:bg-red-600"
            >
              <span>Find My Courses</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </section>

        {/* Two Data Highlight Cards */}
        <section className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Card 1: 2025/2026 Handbook */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-400">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-stone-50">
                2025/2026 UGC Student Handbook
              </h2>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl bg-stone-50 p-3 text-center dark:bg-stone-950">
                <p className="font-mono-code text-xl font-extrabold text-stone-900 tabular-nums dark:text-stone-50">
                  {metadata.totalCourses}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                  Active Courses
                </p>
              </div>
              <div className="rounded-xl bg-stone-50 p-3 text-center dark:bg-stone-950">
                <p className="font-mono-code text-xl font-extrabold text-stone-900 tabular-nums dark:text-stone-50">
                  {totalUniversities}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                  Universities
                </p>
              </div>
              <div className="rounded-xl bg-stone-50 p-3 text-center dark:bg-stone-950">
                <p className="font-mono-code text-xl font-extrabold text-stone-900 tabular-nums dark:text-stone-50">
                  6
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                  A/L Streams
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: 2024/2025 Cut-off Z-Scores */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-stone-50">
                2024/2025 Cut-Off Z-Scores
              </h2>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-stone-50 p-3 text-center dark:bg-stone-950">
                <p className="font-mono-code text-xl font-extrabold text-stone-900 tabular-nums dark:text-stone-50">
                  {metadata.totalDistricts}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                  Districts Covered
                </p>
              </div>
              <div className="rounded-xl bg-stone-50 p-3 text-center dark:bg-stone-950">
                <p className="font-mono-code text-xl font-extrabold text-stone-900 tabular-nums dark:text-stone-50">
                  Sec. 9
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                  After Re-Scrutiny
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white py-5 text-center text-xs text-stone-500 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-400">
        <p>
          Source: <span className="font-semibold">UGC Sri Lanka Student Handbook (Academic Year 2025/2026)</span> &bull; Cut-offs:{' '}
          <span className="font-semibold">{metadata.cutoffYear}</span>
        </p>
      </footer>
    </div>
  );
}
