import { useEffect } from 'react';
import { Bookmark, BookOpen, Clock, Globe, GraduationCap, MapPin, Palette, Users, X } from 'lucide-react';
import { getCourseRule } from '../utils/matcher.js';

export default function CourseDetailModal({
  course,
  districts,
  selectedDistrict,
  zScore,
  isSaved,
  onToggleSave,
  onClose,
}) {
  useEffect(() => {
    if (!course) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [course, onClose]);

  if (!course) return null;

  const rule = getCourseRule(course.courseCode);
  const currentCutoff = selectedDistrict ? course.cutoffs[selectedDistrict] : null;
  const hasZ = typeof zScore === 'number' && Number.isFinite(zScore);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        className="fixed inset-0 bg-stone-950/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={course.courseName}
        className="relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-stone-200 bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-3xl dark:border-stone-800 dark:bg-stone-900"
      >
        <div
          className="flex justify-center bg-stone-50 pt-2.5 sm:hidden dark:bg-stone-950"
          aria-hidden="true"
        >
          <span className="h-1.5 w-10 rounded-full bg-stone-300 dark:bg-stone-700" />
        </div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-stone-200 bg-stone-50 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4 dark:border-stone-800 dark:bg-stone-950">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-code rounded-lg bg-red-800 px-2 py-0.5 text-xs font-bold text-white dark:bg-red-700">
                Uni-Code: {course.uniCode}
              </span>
              <span className="font-mono-code rounded-lg bg-stone-200 px-2 py-0.5 text-xs font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                Course Code: {course.courseCode}
              </span>
              {course.isAllIsland && (
                <span className="inline-flex items-center gap-1 rounded-md bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                  <Globe className="h-3 w-3" /> All-Island Merit (*)
                </span>
              )}
              {course.hasAptitudeTest && (
                <span className="inline-flex items-center gap-1 rounded-md bg-purple-100 px-2 py-0.5 text-xs font-semibold text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                  <Palette className="h-3 w-3" /> Practical / Aptitude Test (#)
                </span>
              )}
            </div>
            <h2 className="mt-2 text-lg font-extrabold text-stone-900 sm:text-xl dark:text-stone-50">
              {course.courseName}
            </h2>
            <p className="text-sm font-medium text-stone-600 dark:text-stone-400">
              {course.university}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close course details"
            className="rounded-xl p-1.5 text-stone-500 hover:bg-stone-200 hover:text-stone-900 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:space-y-5 sm:px-6 sm:py-5">
          {/* Quick Metadata Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-stone-800 dark:bg-stone-950">
              <p className="flex items-center gap-1 text-[10px] font-bold text-stone-500 uppercase dark:text-stone-400">
                <Clock className="h-3 w-3" /> Duration
              </p>
              <p className="mt-1 text-xs font-bold text-stone-900 dark:text-stone-100">
                {course.duration || 'See handbook'}
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-stone-800 dark:bg-stone-950">
              <p className="flex items-center gap-1 text-[10px] font-bold text-stone-500 uppercase dark:text-stone-400">
                <BookOpen className="h-3 w-3" /> Medium
              </p>
              <p className="mt-1 text-xs font-bold text-stone-900 dark:text-stone-100">
                {course.medium || 'See handbook'}
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-stone-800 dark:bg-stone-950">
              <p className="flex items-center gap-1 text-[10px] font-bold text-stone-500 uppercase dark:text-stone-400">
                <Users className="h-3 w-3" /> Proposed Intake
              </p>
              <p className="font-mono-code mt-1 text-xs font-bold text-stone-900 dark:text-stone-100">
                {course.proposedIntake ? course.proposedIntake.toLocaleString() : 'See handbook'}
              </p>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50/70 p-3 dark:border-red-900/60 dark:bg-red-950/40">
              <p className="flex items-center gap-1 text-[10px] font-bold text-red-800 uppercase dark:text-red-300">
                <MapPin className="h-3 w-3" /> {selectedDistrict || 'District'} Cutoff
              </p>
              <p className="font-mono-code mt-1 text-sm font-extrabold text-red-900 dark:text-red-200">
                {currentCutoff === null || currentCutoff === undefined
                  ? '—'
                  : currentCutoff === 'NQC'
                    ? 'NQC'
                    : currentCutoff.toFixed(4)}
              </p>
            </div>
          </div>

          {/* Degree programme */}
          {course.degree && (
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-stone-700 uppercase dark:text-stone-300">
                <GraduationCap className="h-4 w-4 text-red-800 dark:text-red-400" />
                Degree Programme(s)
              </h3>
              <p className="mt-1 text-sm text-stone-700 dark:text-stone-300">{course.degree}</p>
            </div>
          )}

          {/* A/L Subject & Grade Requirements */}
          {rule && (
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-950">
              <h3 className="text-xs font-bold tracking-wide text-stone-700 uppercase dark:text-stone-300">
                G.C.E. (A/L) Entry Requirements
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-stone-900 dark:text-stone-100">
                {rule.subjectSummary}
              </p>
              <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                Eligible streams: <span className="font-semibold">{rule.streams.join(', ')}</span>
              </p>
              {rule.gradeNote && (
                <p className="mt-2 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
                  Grade requirement: {rule.gradeNote}
                </p>
              )}
            </div>
          )}

          {/* O/L Requirements */}
          {course.olRequirements && (
            <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-4 dark:border-orange-900/60 dark:bg-orange-950/30">
              <h3 className="text-xs font-bold tracking-wide text-orange-900 uppercase dark:text-orange-300">
                G.C.E. (O/L) Requirements (Handbook p. 149)
              </h3>
              <p className="mt-1 text-sm font-semibold text-orange-950 dark:text-orange-200">
                {course.olRequirements}
              </p>
              {course.olNote && (
                <p className="mt-1 text-xs text-orange-800 dark:text-orange-300">{course.olNote}</p>
              )}
              <p className="mt-1 text-[11px] text-orange-800/80 dark:text-orange-300/80">
                Certified copy of the original G.C.E. (O/L) certificate must be submitted with your UGC application.
              </p>
            </div>
          )}

          {/* Aptitude test warning */}
          {course.hasAptitudeTest && (
            <div className="rounded-2xl border border-purple-200 bg-purple-50/70 p-4 dark:border-purple-900/60 dark:bg-purple-950/30">
              <h3 className="text-xs font-bold tracking-wide text-purple-900 uppercase dark:text-purple-300">
                Practical / Aptitude Test Required (#)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-purple-900 dark:text-purple-200">
                You must apply directly to the university and pass their Practical/Aptitude Test in addition to meeting the cut-off Z-score.
              </p>
            </div>
          )}

          {/* NQC explanation */}
          {currentCutoff === 'NQC' && (
            <div className="rounded-2xl border border-stone-200 bg-stone-100 p-4 text-xs text-stone-700 dark:border-stone-700 dark:bg-stone-800/60 dark:text-stone-300">
              <p className="font-bold text-stone-900 dark:text-stone-100">
                Why is {selectedDistrict} marked NQC (No Qualified Candidates)?
              </p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                <li>District quota was already filled by higher-ranked candidates from that district.</li>
                <li>Places in this course/university were already filled by higher Z-scores from other districts.</li>
                <li>No candidates from this district satisfied the minimum admission requirements.</li>
              </ul>
            </div>
          )}

          {/* All 25 Districts Comparison Grid */}
          <div>
            <h3 className="mb-2.5 text-xs font-bold tracking-wide text-stone-700 uppercase dark:text-stone-300">
              2024/2025 Cut-Off Z-Scores — All 25 Districts
            </h3>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-5">
              {districts.map((dist) => {
                const val = course.cutoffs[dist];
                const isSelected = dist === selectedDistrict;
                const meetsZ = hasZ && val !== 'NQC' && zScore >= val;
                return (
                  <div
                    key={dist}
                    className={`rounded-lg border px-2.5 py-2 text-center transition ${
                      isSelected
                        ? 'border-red-700 bg-red-50 ring-1 ring-red-700 dark:border-red-500 dark:bg-red-950/60'
                        : meetsZ
                          ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                          : 'border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950'
                    }`}
                  >
                    <p className="truncate text-[10px] font-semibold text-stone-500 dark:text-stone-400">
                      {dist}
                    </p>
                    <p
                      className={`font-mono-code mt-0.5 text-xs font-bold ${
                        val === 'NQC'
                          ? 'text-stone-400'
                          : isSelected
                            ? 'text-red-900 dark:text-red-200'
                            : meetsZ
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-stone-900 dark:text-stone-100'
                      }`}
                    >
                      {val === 'NQC' ? 'NQC' : val.toFixed(4)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-stone-200 bg-stone-50 px-4 py-3.5 pb-5 sm:px-6 sm:py-3.5 dark:border-stone-800 dark:bg-stone-950">
          <button
            type="button"
            onClick={() => onToggleSave(course.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              isSaved
                ? 'bg-red-100 text-red-900 hover:bg-red-200 dark:bg-red-950/70 dark:text-red-300'
                : 'bg-red-800 text-white hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Saved in My List' : 'Save to My List'}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
