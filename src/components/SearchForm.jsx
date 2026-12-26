import { useMemo, useState } from 'react';
import { AlertTriangle, Check, ChevronDown, ChevronUp, MapPin, Search, Sparkles, X } from 'lucide-react';
import { ARTS_BASKETS, STREAM_PRESETS, STREAMS, SUBJECTS_BY_STREAM } from '../data/subjects.js';
import { validateArtsCombination } from '../utils/matcher.js';

export default function SearchForm({
  districts,
  district,
  onDistrictChange,
  stream,
  onStreamChange,
  selectedSubjects,
  onSubjectsChange,
  zScoreInput,
  onZScoreChange,
  zScoreError,
}) {
  const [showCustomPicker, setShowCustomPicker] = useState(false);
  const [subjectSearch, setSubjectSearch] = useState('');
  const [activeBasket, setActiveBasket] = useState('all');

  const presets = STREAM_PRESETS[stream] || [];
  const artsValidation = useMemo(
    () => (stream === 'Arts' ? validateArtsCombination(selectedSubjects) : { valid: true, warnings: [] }),
    [stream, selectedSubjects],
  );

  const toggleSubject = (subj) => {
    if (selectedSubjects.includes(subj)) {
      onSubjectsChange(selectedSubjects.filter((s) => s !== subj));
    } else if (selectedSubjects.length < 3) {
      onSubjectsChange([...selectedSubjects, subj]);
    }
  };

  const applyPreset = (presetSubjects) => {
    onSubjectsChange([...presetSubjects]);
  };

  const isPresetActive = (presetSubjects) =>
    selectedSubjects.length === 3 &&
    presetSubjects.every((s) => selectedSubjects.includes(s));

  const filteredSubjectGroups = useMemo(() => {
    const q = subjectSearch.trim().toLowerCase();
    if (stream === 'Arts') {
      return ARTS_BASKETS.filter((b) => activeBasket === 'all' || b.id === activeBasket)
        .map((b) => ({
          id: b.id,
          name: b.name,
          subjects: b.subjects.filter((s) => !q || s.toLowerCase().includes(q)),
        }))
        .filter((g) => g.subjects.length > 0);
    }
    const list = (SUBJECTS_BY_STREAM[stream] || []).filter(
      (s) => !q || s.toLowerCase().includes(q),
    );
    return [{ id: 'stream', name: `${stream} Subjects`, subjects: list }];
  }, [stream, subjectSearch, activeBasket]);

  return (
    <section className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 dark:border-stone-800 dark:bg-stone-900">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 sm:mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-800 dark:bg-red-950/60 dark:text-red-300">
            <Sparkles className="h-3 w-3" />
            Academic Year 2025/2026 Guide
          </span>
          <h2 className="mt-2 text-lg font-extrabold tracking-tight text-stone-900 sm:text-2xl dark:text-stone-50">
            Check which State University courses match your Z-score
          </h2>
          <p className="mt-1 text-xs text-stone-500 sm:text-sm dark:text-stone-400">
            Select your district, A/L stream, optional 3 subjects, and Z-score to filter accurately by UGC rules.
          </p>
        </div>
      </div>

      {/* Primary Inputs: District + Z-Score */}
      <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-12">
        <div className="md:col-span-6">
          <label
            htmlFor="district-select"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-stone-700 uppercase dark:text-stone-300"
          >
            <MapPin className="h-3.5 w-3.5 text-red-800 dark:text-red-400" />
            District
          </label>
          <div className="relative">
            <select
              id="district-select"
              value={district}
              onChange={(e) => onDistrictChange(e.target.value)}
              className="select-clean w-full cursor-pointer appearance-none rounded-xl border border-stone-300 bg-stone-50 py-2.5 pr-10 pl-3.5 text-base font-semibold text-stone-900 shadow-xs transition focus:border-red-800 focus:bg-white focus:ring-2 focus:ring-red-800/15 focus:outline-none sm:text-sm dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-red-500 dark:focus:bg-stone-900"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
          </div>
        </div>

        <div className="md:col-span-6">
          <label
            htmlFor="zscore-input"
            className="mb-1.5 block text-xs font-bold tracking-wide text-stone-700 uppercase dark:text-stone-300"
          >
            Your G.C.E. (A/L) Z-Score
          </label>
          <div className="relative">
            <input
              id="zscore-input"
              type="number"
              inputMode="decimal"
              step="0.0001"
              min="-3.0000"
              max="4.0000"
              value={zScoreInput}
              onChange={(e) => onZScoreChange(e.target.value)}
              placeholder="e.g. 1.6524 or -0.2500"
              className={`font-mono-code w-full rounded-xl border px-3.5 py-2.5 pr-20 text-base font-semibold shadow-xs transition focus:bg-white focus:ring-2 focus:outline-none sm:text-sm dark:bg-stone-950 dark:text-stone-100 ${
                zScoreError
                  ? 'border-red-500 bg-red-50 text-red-900 focus:border-red-600 focus:ring-red-500/20 dark:bg-red-950/30 dark:text-red-200 dark:focus:bg-red-950/50'
                  : 'border-stone-300 bg-stone-50 text-stone-900 focus:border-red-800 focus:ring-red-800/15 dark:border-stone-700 dark:focus:border-red-500 dark:focus:bg-stone-900'
              }`}
            />
            {zScoreInput !== '' && (
              <button
                type="button"
                onClick={() => onZScoreChange('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-stone-500 hover:bg-stone-200 hover:text-stone-800 dark:hover:bg-stone-800 dark:hover:text-stone-200"
              >
                Clear
              </button>
            )}
          </div>
          {zScoreError && (
            <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">{zScoreError}</p>
          )}
        </div>
      </div>

      {/* Stream Visual Selector */}
      <div className="mt-5">
        <p className="mb-2 text-xs font-bold tracking-wide text-stone-700 uppercase dark:text-stone-300">
          Subject Stream
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {STREAMS.map((s) => {
            const active = stream === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onStreamChange(s.id);
                  setSubjectSearch('');
                  setActiveBasket('all');
                }}
                className={`flex min-h-[54px] flex-col items-start justify-center rounded-xl border p-2.5 text-left transition sm:p-3 ${
                  active
                    ? 'border-red-800 bg-red-800 text-white shadow-sm dark:border-red-600 dark:bg-red-700'
                    : 'border-stone-200 bg-stone-50 text-stone-800 hover:border-red-300 hover:bg-red-50/60 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200 dark:hover:border-red-700/60 dark:hover:bg-stone-800'
                }`}
              >
                <span className="text-xs font-bold sm:text-sm">{s.short}</span>
                <span
                  className={`mt-0.5 line-clamp-1 text-[10px] sm:text-[11px] ${
                    active ? 'text-red-100' : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subject Combination Panel */}
      <div className="mt-4 rounded-2xl border border-stone-200/80 bg-stone-50/80 p-3.5 sm:mt-5 sm:p-4 dark:border-stone-800 dark:bg-stone-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold tracking-wide text-stone-700 uppercase dark:text-stone-300">
              A/L Subject Combination{' '}
              <span className="font-normal text-stone-500 normal-case dark:text-stone-400">
                (recommended for accurate filtering — e.g. Maths+ICT, Bio+Agri, Arts)
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            {selectedSubjects.length > 0 && (
              <button
                type="button"
                onClick={() => onSubjectsChange([])}
                className="text-xs font-semibold text-red-800 hover:underline dark:text-red-400"
              >
                Skip subjects (show all {stream})
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowCustomPicker((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 shadow-xs transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <span>Custom 3 Subjects</span>
              {showCustomPicker ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* 1-Click Presets */}
        <div className="mt-3 flex flex-wrap gap-2">
          {presets.map((preset) => {
            const active = isPresetActive(preset.subjects);
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => (active ? onSubjectsChange([]) : applyPreset(preset.subjects))}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition sm:py-1.5 ${
                  active
                    ? 'border-red-800 bg-red-800 text-white shadow-xs dark:border-red-600 dark:bg-red-700'
                    : 'border-stone-200 bg-white text-stone-700 hover:border-red-300 hover:bg-red-50 hover:text-red-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-red-700 dark:hover:bg-red-950/40'
                }`}
              >
                {active && <Check className="h-3 w-3" />}
                <span>{preset.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Subject Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {selectedSubjects.length === 0 ? (
            <span className="text-xs text-stone-500 italic dark:text-stone-400">
              No subjects selected — showing all {stream} stream courses with subject prerequisite badges.
            </span>
          ) : (
            <>
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Selected ({selectedSubjects.length}/3):
              </span>
              {selectedSubjects.map((sub) => (
                <span
                  key={sub}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800/80"
                >
                  {sub}
                  <button
                    type="button"
                    onClick={() => toggleSubject(sub)}
                    aria-label={`Remove ${sub}`}
                    className="rounded hover:bg-emerald-200/70 dark:hover:bg-emerald-900"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
              {selectedSubjects.length < 3 && (
                <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
                  Pick {3 - selectedSubjects.length} more {3 - selectedSubjects.length === 1 ? 'subject' : 'subjects'} to apply subject filter.
                </span>
              )}
            </>
          )}
        </div>

        {/* Arts basket validation warning */}
        {stream === 'Arts' && selectedSubjects.length === 3 && !artsValidation.valid && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div className="space-y-0.5">
              {artsValidation.warnings.map((w) => (
                <p key={w}>{w}</p>
              ))}
            </div>
          </div>
        )}

        {/* Expandable Custom 3-Subject Picker */}
        {showCustomPicker && (
          <div className="mt-4 rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={subjectSearch}
                  onChange={(e) => setSubjectSearch(e.target.value)}
                  placeholder="Search subjects..."
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2 pr-3 pl-8 text-base text-stone-900 focus:border-red-700 focus:bg-white focus:outline-none sm:py-1.5 sm:text-xs dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:bg-stone-900"
                />
              </div>
              {stream === 'Arts' && (
                <div className="no-scrollbar flex w-full gap-1.5 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:pb-0">
                  {[
                    { id: 'all', label: 'All Baskets' },
                    { id: 'basket1', label: 'B1: Social' },
                    { id: 'basket2', label: 'B2: Religion' },
                    { id: 'basket3', label: 'B3: Aesthetic' },
                    { id: 'basket4', label: 'B4: Languages' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveBasket(tab.id)}
                      className={`shrink-0 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-2 sm:py-1 ${
                        activeBasket === tab.id
                          ? 'bg-red-800 text-white dark:bg-red-700'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-3 max-h-60 space-y-3 overflow-y-auto pr-1">
              {filteredSubjectGroups.map((group) => (
                <div key={group.id}>
                  <p className="mb-1.5 text-[11px] font-bold text-stone-500 uppercase dark:text-stone-400">
                    {group.name}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.subjects.map((subj) => {
                      const picked = selectedSubjects.includes(subj);
                      const disabled = !picked && selectedSubjects.length >= 3;
                      return (
                        <button
                          key={subj}
                          type="button"
                          disabled={disabled}
                          onClick={() => toggleSubject(subj)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition sm:px-2.5 sm:py-1 ${
                            picked
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : disabled
                                ? 'cursor-not-allowed border-stone-200 bg-stone-50 text-stone-400 opacity-55 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-600'
                                : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-red-400 hover:bg-red-50 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-300 dark:hover:border-red-700'
                          }`}
                        >
                          {subj}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              {filteredSubjectGroups.length === 0 && (
                <p className="py-4 text-center text-xs text-stone-500">No subjects match "{subjectSearch}".</p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
