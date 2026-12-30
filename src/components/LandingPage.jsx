import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  GraduationCap,
  Moon,
  Sun,
} from 'lucide-react';

let hasPlayedInitialCount = false;

function useCountUp(target, durationMs = 2000) {
  const [value, setValue] = useState(() => (hasPlayedInitialCount ? target : 0));

  useEffect(() => {
    if (hasPlayedInitialCount) {
      setValue(target);
      return undefined;
    }

    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setValue(target);
      hasPlayedInitialCount = true;
      return undefined;
    }

    let rafId = null;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
        hasPlayedInitialCount = true;
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return value;
}

export default function LandingPage({
  metadata,
  totalUniversities,
  darkMode,
  onToggleDark,
  onContinue,
  onPrefetch,
}) {
  const coursesCount = useCountUp(metadata.totalCourses, 2000);
  const universitiesCount = useCountUp(totalUniversities, 2000);
  const streamsCount = useCountUp(6, 2000);
  const districtsCount = useCountUp(metadata.totalDistricts, 2000);
  const secCount = useCountUp(9, 2000);

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      {/* Minimal Top Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2.5 px-3.5 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-800 to-red-950 text-white shadow-sm sm:h-10 sm:w-10">
              <GraduationCap className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-tight text-stone-900 sm:text-lg dark:text-stone-50">
                Sri Lanka Uni Course Finder
              </p>
              <p className="truncate text-[11px] font-medium text-stone-500 sm:text-xs dark:text-stone-400">
                UGC Student Handbook 2025/2026
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 sm:flex">
              <a
                href="/universities/"
                className="rounded-lg px-2.5 py-1.5 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
              >
                Universities
              </a>
              <a
                href="/streams/"
                className="rounded-lg px-2.5 py-1.5 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
              >
                A/L Streams
              </a>
              <a
                href="/districts/"
                className="rounded-lg px-2.5 py-1.5 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
              >
                Districts
              </a>
              <a
                href="/courses/"
                className="rounded-lg px-2.5 py-1.5 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
              >
                Courses
              </a>
            </nav>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 shadow-xs transition hover:bg-stone-100 hover:text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-3.5 py-7 sm:px-6 sm:py-16 lg:px-8">
        {/* Hero Section */}
        <section className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-5xl dark:text-stone-50">
            Sri Lanka State University{' '}
            <span className="text-red-800 dark:text-red-400">Course Finder</span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:mt-4 sm:text-lg dark:text-stone-300">
            <span className="font-bold text-stone-900 dark:text-stone-100">
              2025/2026 UGC Student Handbook
            </span>{' '}
            &amp;{' '}
            <span className="font-bold text-stone-900 dark:text-stone-100">
              2024/2025 Cut-off Z-Scores
            </span>
            <span className="mt-1 block">(G.C.E. A/L Examination 2024, after re-scrutiny)</span>
          </p>

          <div className="mt-6 flex flex-col items-center justify-center sm:mt-8 sm:flex-row">
            <button
              type="button"
              onClick={onContinue}
              onMouseEnter={onPrefetch}
              onTouchStart={onPrefetch}
              onFocus={onPrefetch}
              className="group inline-flex w-auto items-center justify-center gap-2.5 rounded-2xl bg-red-800 px-6 py-3.5 text-base font-bold text-white shadow-md shadow-red-950/20 transition hover:bg-red-900 focus:ring-4 focus:ring-red-800/25 focus:outline-none sm:px-8 sm:py-4 dark:bg-red-700 dark:hover:bg-red-600"
            >
              <span>Find My Courses</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </section>

        {/* Two Data Highlight Cards */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
          {/* Card 1: 2025/2026 Handbook */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:rounded-3xl sm:p-6 dark:border-stone-800 dark:bg-stone-900">
            <div className="grid grid-cols-3">
              <div className="bg-white px-2 py-2 text-center sm:px-3 sm:py-3 dark:bg-stone-900">
                <p className="font-mono-code text-3xl font-extrabold text-stone-900 tabular-nums sm:text-4xl dark:text-stone-50">
                  {coursesCount}
                </p>
                <p className="mt-1 text-[10px] font-medium text-stone-500 sm:text-[11px] dark:text-stone-400">
                  Active Courses
                </p>
              </div>
              <div className="bg-white px-2 py-2 text-center sm:px-3 sm:py-3 dark:bg-stone-900">
                <p className="font-mono-code text-3xl font-extrabold text-stone-900 tabular-nums sm:text-4xl dark:text-stone-50">
                  {universitiesCount}
                </p>
                <p className="mt-1 text-[10px] font-medium text-stone-500 sm:text-[11px] dark:text-stone-400">
                  Universities
                </p>
              </div>
              <div className="bg-white px-2 py-2 text-center sm:px-3 sm:py-3 dark:bg-stone-900">
                <p className="font-mono-code text-3xl font-extrabold text-stone-900 tabular-nums sm:text-4xl dark:text-stone-50">
                  {streamsCount}
                </p>
                <p className="mt-1 text-[10px] font-medium text-stone-500 sm:text-[11px] dark:text-stone-400">
                  A/L Streams
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center justify-center gap-2.5 pt-2 text-center sm:mt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-800 sm:h-11 sm:w-11 sm:rounded-2xl dark:bg-red-950/60 dark:text-red-400">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="text-base font-extrabold text-stone-900 sm:text-lg dark:text-stone-50">
                2025/2026 UGC Student Handbook
              </h2>
            </div>
          </div>

          {/* Card 2: 2024/2025 Cut-off Z-Scores */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:rounded-3xl sm:p-6 dark:border-stone-800 dark:bg-stone-900">
            <div className="grid grid-cols-2">
              <div className="bg-white px-2 py-2 text-center sm:px-3 sm:py-3 dark:bg-stone-900">
                <p className="font-mono-code text-3xl font-extrabold text-stone-900 tabular-nums sm:text-4xl dark:text-stone-50">
                  {districtsCount}
                </p>
                <p className="mt-1 text-[10px] font-medium text-stone-500 sm:text-[11px] dark:text-stone-400">
                  Districts Covered
                </p>
              </div>
              <div className="bg-white px-2 py-2 text-center sm:px-3 sm:py-3 dark:bg-stone-900">
                <p className="font-mono-code whitespace-nowrap text-2xl font-extrabold text-stone-900 tabular-nums sm:text-4xl dark:text-stone-50">
                  Sec. {secCount}
                </p>
                <p className="mt-1 text-[10px] font-medium text-stone-500 sm:text-[11px] dark:text-stone-400">
                  After Re-Scrutiny
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center justify-center gap-2.5 pt-2 text-center sm:mt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 sm:h-11 sm:w-11 sm:rounded-2xl dark:bg-amber-950/60 dark:text-amber-400">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h2 className="text-base font-extrabold text-stone-900 sm:text-lg dark:text-stone-50">
                2024/2025 Cut-Off Z-Scores
              </h2>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white py-5 text-center text-xs text-stone-500 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-400">
        <div className="mx-auto max-w-5xl space-y-1.5 px-4">
          <p>
            Source: <span className="font-semibold">UGC Sri Lanka Student Handbook (Academic Year 2025/2026)</span> &bull; Cut-offs:{' '}
            <span className="font-semibold">{metadata.cutoffYear}</span> &bull; Independent guidance tool &mdash; not affiliated with UGC.
          </p>
          <nav aria-label="Site information" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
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
    </div>
  );
}
