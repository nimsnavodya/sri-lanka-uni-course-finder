import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Moon,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from 'lucide-react';

export default function LandingPage({
  metadata,
  totalUniversities,
  darkMode,
  onToggleDark,
  onContinue,
}) {
  const steps = [
    {
      num: '1',
      icon: MapPin,
      title: 'Choose District & Stream',
      desc: 'Select from all 25 districts and 6 main G.C.E. (A/L) subject streams.',
    },
    {
      num: '2',
      icon: SlidersHorizontal,
      title: 'Pick 3 Subjects & Z-Score',
      desc: 'Use 1-click presets (Maths+ICT, Bio+Agri) or the custom 3-subject picker (incl. 4 Arts baskets).',
    },
    {
      num: '3',
      icon: CheckCircle2,
      title: 'Compare & Save Uni-Codes',
      desc: 'Review eligible & borderline courses, check all 25 districts, and build your preference list.',
    },
  ];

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

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Hero Section */}
        <section className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-xs font-semibold text-red-900 dark:border-red-900/60 dark:bg-red-950/60 dark:text-red-300">
            <Sparkles className="h-3.5 w-3.5" />
            UGC Sri Lanka &bull; Official Handbook Data
          </span>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-5xl dark:text-stone-50">
            Sri Lanka State University{' '}
            <span className="text-red-800 dark:text-red-400">Course Finder</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
            Built directly from the{' '}
            <span className="font-bold text-stone-900 dark:text-stone-100">
              2025/2026 UGC Student Handbook
            </span>
            , complete with official{' '}
            <span className="font-bold text-stone-900 dark:text-stone-100">
              2024/2025 Cut-off Z-Scores
            </span>{' '}
            (G.C.E. A/L Examination 2024, after re-scrutiny).
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onContinue}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-red-800 px-8 py-4 text-base font-bold text-white shadow-md shadow-red-950/20 transition hover:bg-red-900 focus:ring-4 focus:ring-red-800/25 focus:outline-none sm:w-auto dark:bg-red-700 dark:hover:bg-red-600"
            >
              <span>Next &mdash; Find My Courses</span>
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
              <div>
                <p className="text-[11px] font-bold tracking-wider text-red-800 uppercase dark:text-red-400">
                  Data Source 01
                </p>
                <h2 className="text-lg font-extrabold text-stone-900 dark:text-stone-50">
                  2025/2026 UGC Student Handbook
                </h2>
              </div>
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

            <ul className="mt-5 space-y-2 text-sm text-stone-600 dark:text-stone-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Official UGC Uni-Codes, duration, medium of instruction, and proposed intakes.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Exact A/L subject pre-requisites including Maths+ICT, Bio+Agri, and Arts 4-basket rules.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>G.C.E. (O/L) grade requirements and Practical / Aptitude Test (#) indicators.</span>
              </li>
            </ul>
          </div>

          {/* Card 2: 2024/2025 Cut-off Z-Scores */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-amber-700 uppercase dark:text-amber-400">
                  Data Source 02
                </p>
                <h2 className="text-lg font-extrabold text-stone-900 dark:text-stone-50">
                  2024/2025 Cut-Off Z-Scores
                </h2>
              </div>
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

            <ul className="mt-5 space-y-2 text-sm text-stone-600 dark:text-stone-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>Previous year minimum Z-scores for every Course &times; University in each district.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>Identifies All-Island Merit (*) courses, NQC entries, and exact Z-score margins.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>Includes Close / Borderline view (+0.05 / +0.10 / +0.20) for near-miss courses.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 3-Step Overview */}
        <section className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
          <p className="text-center text-xs font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
            How It Works
          </p>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-red-800 dark:bg-stone-800 dark:text-red-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-stone-900 dark:text-stone-50">
                      {step.num}. {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Disclaimer + Secondary CTA */}
        <section className="mt-8 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 sm:flex-row sm:items-center sm:px-5 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
            <p className="leading-relaxed">
              <span className="font-bold">Guidance Only:</span> {metadata.disclaimer} Note that{' '}
              {metadata.totalSuspended} GWUIM programmes listed in 2024/2025 cut-offs are temporarily suspended for
              2025/2026 and are excluded from active results.
            </p>
          </div>
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-800 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600"
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4" />
          </button>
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
