import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Bookmark, Check, Copy, FileDown, Trash2, X } from 'lucide-react';

export default function PreferenceDrawer({
  open,
  onClose,
  shortlist,
  district,
  stream,
  selectedSubjects,
  zScore,
  borderlineMargin,
  metadata,
  onRemove,
  onMove,
  onClear,
  onSelectCourse,
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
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
  }, [open, onClose]);

  if (!open) return null;

  const formatListText = () => {
    const header = `My UGC University Preference List (${district} District — 2024/2025 Cutoffs)\n` + '='.repeat(60);
    const lines = shortlist.map((c, idx) => {
      const cut = c.cutoffs[district];
      const cutStr = cut === 'NQC' ? 'NQC' : cut.toFixed(4);
      return `${idx + 1}. [${c.uniCode}] ${c.courseName} — ${c.university} (Cutoff: ${cutStr})`;
    });
    return [header, ...lines].join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatListText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handlePrint = async () => {
    const { printPreferencePdf } = await import('../utils/printPreferencePdf.js');
    printPreferencePdf({
      shortlist,
      district,
      stream,
      selectedSubjects,
      zScore,
      borderlineMargin,
      metadata,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-stone-950/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="My UGC Preference List"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-stone-900"
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            <Bookmark className="h-5 w-5 text-red-800 dark:text-red-400" />
            <div>
              <h2 className="text-base font-bold text-stone-900 dark:text-stone-50">
                My Preference List
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {shortlist.length} saved {shortlist.length === 1 ? 'course' : 'courses'}
                {district ? ` • ${district}` : ''}
                {stream ? ` • ${stream}` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preference list"
            className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {shortlist.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 dark:bg-stone-800">
                <Bookmark className="h-6 w-6 text-stone-400" />
              </div>
              <p className="mt-3 text-sm font-semibold text-stone-700 dark:text-stone-200">
                No courses saved yet
              </p>
              <p className="mt-1 max-w-xs text-xs text-stone-500 dark:text-stone-400">
                Click the bookmark icon on any course card to build your ordered list of UGC Uni-Codes.
              </p>
            </div>
          ) : (
            <ol className="space-y-2.5">
              {shortlist.map((course, idx) => {
                const cutoff = district ? course.cutoffs[district] : undefined;
                return (
                  <li
                    key={course.id}
                    className="rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-stone-800 dark:bg-stone-950"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-red-800 text-xs font-bold text-white tabular-nums dark:bg-red-700">
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectCourse(course);
                          }}
                          className="text-left text-sm font-semibold text-stone-900 hover:text-red-800 dark:text-stone-100 dark:hover:text-red-400"
                        >
                          {course.courseName}
                        </button>
                        <p className="text-xs text-stone-500 dark:text-stone-400">{course.university}</p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono-code rounded bg-stone-200/80 px-1.5 py-0.5 font-semibold text-stone-800 dark:bg-stone-800 dark:text-stone-200">
                            {course.uniCode}
                          </span>
                          <span className="font-mono-code text-stone-600 dark:text-stone-400">
                            Cutoff:{' '}
                            {cutoff === undefined
                              ? 'Select district'
                              : cutoff === 'NQC'
                                ? 'NQC'
                                : cutoff.toFixed(4)}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => onMove(idx, -1)}
                          aria-label="Move up"
                          className="rounded p-1 text-stone-500 hover:bg-stone-200 disabled:opacity-30 dark:hover:bg-stone-800"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === shortlist.length - 1}
                          onClick={() => onMove(idx, 1)}
                          aria-label="Move down"
                          className="rounded p-1 text-stone-500 hover:bg-stone-200 disabled:opacity-30 dark:hover:bg-stone-800"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(course.id)}
                          aria-label="Remove from list"
                          className="rounded p-1 text-stone-400 hover:bg-red-100 hover:text-red-700 dark:hover:bg-red-950/60 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        {shortlist.length > 0 && (
          <div className="border-t border-stone-200 bg-stone-50 px-5 py-3.5 dark:border-stone-800 dark:bg-stone-950">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-800 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy Uni-Codes'}
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                <FileDown className="h-4 w-4" />
                Save PDF
              </button>
              <button
                type="button"
                onClick={onClear}
                aria-label="Clear all saved courses"
                className="rounded-xl border border-stone-300 bg-white p-2 text-stone-500 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:border-stone-700 dark:bg-stone-900 dark:hover:border-red-800 dark:hover:bg-red-950/50 dark:hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
