import { Award, Building2, CheckCircle2, TrendingUp } from 'lucide-react';

export default function StatsSummary({ stats, hasZScore }) {
  const cards = [
    {
      label: 'Eligible Courses',
      value: hasZScore ? stats.eligibleCount : stats.totalStreamCourses,
      sub: hasZScore ? 'Z-score meets or exceeds cutoff' : 'Enter Z-score to filter',
      icon: CheckCircle2,
      accent: 'text-emerald-700 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      border: 'border-emerald-200/70 dark:border-emerald-900/60',
    },
    {
      label: `+${stats.borderlineMargin.toFixed(2)}`,
      value: hasZScore ? stats.borderlineCount : '—',
      sub: hasZScore ? 'Slightly above your Z-score (vacancies)' : 'Slightly above your Z-score',
      icon: TrendingUp,
      accent: 'text-amber-700 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      border: 'border-amber-200/70 dark:border-amber-900/60',
    },
    {
      label: 'Universities',
      value: hasZScore ? stats.eligibleUniversityCount : stats.streamUniversityCount,
      sub: hasZScore ? 'With eligible courses' : 'Offering your stream courses',
      icon: Building2,
      accent: 'text-red-800 dark:text-red-400',
      bg: 'bg-red-50 dark:bg-red-950/40',
      border: 'border-red-200/70 dark:border-red-900/60',
    },
    {
      label: 'Highest Qualified Cutoff',
      value: hasZScore && stats.highestCutoff !== null ? stats.highestCutoff.toFixed(4) : '—',
      sub: stats.highestCourseName || 'Top matching course in district',
      icon: Award,
      accent: 'text-indigo-700 dark:text-indigo-400',
      bg: 'bg-indigo-50 dark:bg-indigo-950/40',
      border: 'border-indigo-200/70 dark:border-indigo-900/60',
      mono: true,
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`rounded-2xl border bg-white p-3 shadow-xs transition sm:p-4 dark:bg-stone-900 ${card.border}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold leading-tight tracking-wide text-stone-500 uppercase sm:text-xs dark:text-stone-400">
                  {card.label}
                </p>
                <p
                  className={`mt-1 font-extrabold text-stone-900 tabular-nums sm:mt-1.5 dark:text-stone-50 ${
                    card.mono ? 'font-mono-code text-lg sm:text-xl' : 'text-xl sm:text-2xl'
                  }`}
                >
                  {card.value}
                </p>
              </div>
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-9 sm:w-9 ${card.bg}`}>
                <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${card.accent}`} />
              </div>
            </div>
            <p className="mt-1.5 truncate text-[11px] text-stone-500 sm:mt-2 sm:text-xs dark:text-stone-400" title={String(card.sub)}>
              {card.sub}
            </p>
          </div>
        );
      })}
    </section>
  );
}
