/**
 * Lightweight static summary used by the Landing Page so `/` never downloads
 * the full 340+ KB handbookData.json bundle on initial paint.
 * Kept in sync with src/data/handbookData.json via automated unit test.
 */
export const LANDING_META = {
  totalCourses: 258,
  totalUniversities: 20,
  totalDistricts: 25,
  cutoffYear: '2024/2025 (G.C.E. A/L Examination 2024, after re-scrutiny)',
};
