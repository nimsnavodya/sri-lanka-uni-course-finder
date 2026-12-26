import { memo, useState } from 'react';
import { Bookmark, Check, Clock, Copy, Globe, Info, Layers, Palette } from 'lucide-react';

export function formatMargin(margin) {
  if (margin === null || margin === undefined) return null;
  const sign = margin >= 0 ? '+' : '';
  return `${sign}${margin.toFixed(4)}`;
}

function CourseCard({ course, zScore, isSaved, onToggleSave, onOpenDetail }) {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(course.uniCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1500);
    } catch {
      // ignore
    }
  };

  const statusStyles = {
    eligible: 'border-emerald-200/80 dark:border-emerald-900/60',
    borderline: 'border-amber-300/90 dark:border-amber-800/70',
    nqc: 'border-stone-200 dark:border-stone-800',
    other: 'border-stone-200 dark:border-stone-800',
    all: 'border-stone-200 dark:border-stone-800',
  };

  const marginBadge = {
    eligible: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800/70',
    borderline: 'bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/70',
    other: 'bg-stone-100 text-stone-600 ring-1 ring-stone-200 dark:bg-stone-800 dark:text-stone-400 dark:ring-stone-700',
  };

  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:bg-stone-900 ${
        statusStyles[course.status] || statusStyles.all
      }`}
    >
      {/* Top Row: Uni-Code + Flags + Bookmark */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyCode}
            title="Click to copy Uni-Code"
            className="font-mono-code inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-bold text-stone-800 transition hover:bg-red-100 hover:text-red-900 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-red-950/60 dark:hover:text-red-300"
          >
            {course.uniCode}
            {copiedCode ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-2.5 w-2.5 opacity-60" />}
          </button>

          {course.isAllIsland && (
            <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Globe className="h-2.5 w-2.5" />
              All-Island *
            </span>
          )}
          {course.hasAptitudeTest && (
            <span className="inline-flex items-center gap-1 rounded-md bg-purple-50 px-1.5 py-0.5 text-[10px] font-bold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
              <Palette className="h-2.5 w-2.5" />
              Aptitude #
            </span>
          )}
          {course.isMultiStream && (
            <span className="inline-flex items-center gap-1 rounded-md bg-sky-50 px-1.5 py-0.5 text-[10px] font-bold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
              <Layers className="h-2.5 w-2.5" />
              Multi-Stream
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(course.id)}
          aria-label={isSaved ? 'Remove from preference list' : 'Save to preference list'}
          className={`rounded-lg p-1.5 transition ${
            isSaved
              ? 'bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-400'
              : 'text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Title & University */}
      <div className="mt-2.5">
        <h3 className="text-sm font-bold leading-snug text-stone-900 group-hover:text-red-800 dark:text-stone-50 dark:group-hover:text-red-400">
          {course.courseName}
        </h3>
        <p className="mt-1 text-xs font-medium text-stone-600 dark:text-stone-400">
          {course.university}
        </p>
      </div>

      {/* Z-Score Box */}
      <div className="mt-3.5 rounded-xl bg-stone-50 p-3 dark:bg-stone-950">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold tracking-wide text-stone-500 uppercase dark:text-stone-400">
              2024/25 Cutoff
            </p>
            <p
              className={`font-mono-code text-xl font-extrabold ${
                course.isNqc
                  ? 'text-stone-500 dark:text-stone-400'
                  : course.status === 'eligible'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : course.status === 'borderline'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-stone-900 dark:text-stone-100'
              }`}
            >
              {course.isNqc ? 'NQC' : course.cutoff.toFixed(4)}
            </p>
          </div>

          {!course.isNqc && course.margin !== null && (
            <div className="text-right">
              <p className="text-[10px] font-medium text-stone-500 dark:text-stone-400">
                Your Z: <span className="font-mono-code">{zScore.toFixed(4)}</span>
              </p>
              <span
                className={`font-mono-code mt-0.5 inline-block rounded-md px-1.5 py-0.5 text-xs font-bold ${
                  marginBadge[course.status] || marginBadge.other
                }`}
              >
                {formatMargin(course.margin)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Meta pills */}
      <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-stone-600 dark:text-stone-400">
        {course.duration && (
          <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 dark:bg-stone-800">
            <Clock className="h-3 w-3" />
            {course.duration}
          </span>
        )}
        {course.medium && (
          <span className="rounded-md bg-stone-100 px-2 py-0.5 dark:bg-stone-800">
            {course.medium}
          </span>
        )}
        {course.olRequirements && (
          <span className="rounded-md bg-orange-50 px-2 py-0.5 font-medium text-orange-800 dark:bg-orange-950/50 dark:text-orange-300">
            O/L Req
          </span>
        )}
        {course.gradeNote && (
          <span className="rounded-md bg-rose-50 px-2 py-0.5 font-medium text-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
            Grade Req
          </span>
        )}
      </div>

      {/* Subject requirement hint */}
      {course.subjectSummary && (
        <p className="mt-2.5 line-clamp-2 text-[11px] leading-relaxed text-stone-500 dark:text-stone-400">
          <span className="font-semibold text-stone-700 dark:text-stone-300">Subjects:</span>{' '}
          {course.subjectSummary}
        </p>
      )}

      {/* Footer action */}
      <div className="mt-auto pt-3">
        <button
          type="button"
          onClick={() => onOpenDetail(course)}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-red-700 dark:hover:bg-red-950/40 dark:hover:text-red-300"
        >
          <Info className="h-3.5 w-3.5" />
          View Details &amp; All 25 Districts
        </button>
      </div>
    </article>
  );
}

export default memo(CourseCard);
