import { describe, expect, it } from 'vitest';
import handbookData from '../data/handbookData.json' with { type: 'json' };
import { LANDING_META } from '../data/landingMeta.js';
import { matchCourses, validateArtsCombination } from './matcher.js';

const { courses } = handbookData;

describe('UGC Course Matcher', () => {
  it('Maths + Physics + ICT excludes Engineering & Physical Science (013) and includes PS-ICT, CS, AI, Data Science, Applied Sci', () => {
    const res = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Physical Science',
      selectedSubjects: ['Combined Mathematics', 'Physics', 'Information & Communication Technology'],
      zScore: 2.5,
    });
    const codes = new Set(res.all.map((c) => c.courseCode));
    expect(codes.has('008')).toBe(false); // Engineering
    expect(codes.has('009')).toBe(false); // Engineering EM
    expect(codes.has('010')).toBe(false); // Engineering TM
    expect(codes.has('143')).toBe(false); // Electronic & Intelligent Systems Eng
    expect(codes.has('013')).toBe(false); // Physical Science

    expect(codes.has('108')).toBe(true); // Physical Science - ICT
    expect(codes.has('012')).toBe(true); // Computer Science
    expect(codes.has('117')).toBe(true); // AI
    expect(codes.has('119')).toBe(true); // Electronics & CS
    expect(codes.has('136')).toBe(true); // Data Science
    expect(codes.has('015')).toBe(true); // Applied Sciences (Physical)
    expect(codes.has('060')).toBe(true); // Statistics & Operations Research
  });

  it('Maths + Physics + Chemistry includes Engineering & Physical Science (013) and excludes Physical Science - ICT (108)', () => {
    const res = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Physical Science',
      selectedSubjects: ['Combined Mathematics', 'Physics', 'Chemistry'],
      zScore: 2.5,
    });
    const codes = new Set(res.all.map((c) => c.courseCode));
    expect(codes.has('008')).toBe(true);
    expect(codes.has('013')).toBe(true);
    expect(codes.has('108')).toBe(false);
  });

  it('Bio + Chemistry + Agriculture excludes Medicine/Dental/Vet and includes Bio Science & Agriculture courses', () => {
    const res = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Biological Science',
      selectedSubjects: ['Biology', 'Chemistry', 'Agricultural Science'],
      zScore: 2.5,
    });
    const codes = new Set(res.all.map((c) => c.courseCode));
    expect(codes.has('001')).toBe(false); // Medicine
    expect(codes.has('002')).toBe(false); // Dental
    expect(codes.has('003')).toBe(false); // Vet
    expect(codes.has('032')).toBe(false); // Ayurveda
    expect(codes.has('033')).toBe(false); // Unani
    expect(codes.has('036')).toBe(false); // Siddha
    expect(codes.has('051')).toBe(false); // Pharmacy
    expect(codes.has('052')).toBe(false); // MLS
    expect(codes.has('053')).toBe(false); // Radiography
    expect(codes.has('054')).toBe(false); // Physiotherapy
    expect(codes.has('138')).toBe(false); // Medical Imaging

    expect(codes.has('006')).toBe(true); // Biological Science
    expect(codes.has('007')).toBe(true); // Applied Sciences (Bio)
    expect(codes.has('039')).toBe(true); // Agricultural Tech & Mgmt
    expect(codes.has('004')).toBe(true); // Agriculture
    expect(codes.has('094')).toBe(true); // Agri Business
    expect(codes.has('095')).toBe(true); // Green Tech
    expect(codes.has('005')).toBe(true); // Food Science & Nutrition
    expect(codes.has('073')).toBe(true); // Export Agriculture
  });

  it('Bio + Chemistry + Physics includes Medicine, Dental, Vet & Allied Health', () => {
    const res = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Biological Science',
      selectedSubjects: ['Biology', 'Chemistry', 'Physics'],
      zScore: 2.5,
    });
    const codes = new Set(res.all.map((c) => c.courseCode));
    expect(codes.has('001')).toBe(true);
    expect(codes.has('002')).toBe(true);
    expect(codes.has('003')).toBe(true);
    expect(codes.has('051')).toBe(true);
  });

  it('Arts combinations filter Music/Arabic/TESL/SAB variants accurately', () => {
    const polGeoMaths = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Arts',
      selectedSubjects: ['Political Science', 'Geography', 'Mathematics'],
      zScore: 1.8,
    });
    const pgmIds = new Set(polGeoMaths.all.map((c) => c.id));
    expect(pgmIds.has('019A')).toBe(true); // Arts Colombo
    expect(pgmIds.has('021L-arts')).toBe(true); // Arts (SAB) - A
    expect(pgmIds.has('021L-commerce')).toBe(false); // Arts (SAB) - B is Commerce only
    expect(pgmIds.has('068C')).toBe(false); // Music
    expect(pgmIds.has('084J')).toBe(false); // Arabic
    expect(pgmIds.has('105C')).toBe(false); // TESL
    expect(pgmIds.has('025A')).toBe(true); // Law
    expect(pgmIds.has('111B')).toBe(true); // GIS

    const musicHistSin = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Arts',
      selectedSubjects: ['Music', 'History', 'Sinhala'],
      zScore: 1.5,
    });
    const mhIds = new Set(musicHistSin.all.map((c) => c.id));
    expect(mhIds.has('068C')).toBe(true); // Music USJ
    expect(mhIds.has('068Z')).toBe(true); // Music UVPA
    expect(mhIds.has('069Z')).toBe(false); // Dance UVPA
  });

  it('handles borderline margin, NQC, All-Island, Aptitude Test, and negative Z-scores', () => {
    const res = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Arts',
      selectedSubjects: [],
      zScore: 1.6,
      borderlineMargin: 0.1,
    });
    // Arts Colombo is 1.6852 (borderline at +0.10, NOT eligible)
    const artsColBorderline = res.borderline.find((c) => c.id === '019A');
    expect(artsColBorderline).toBeTruthy();
    expect(artsColBorderline.margin).toBeCloseTo(-0.0852, 4);

    // At 0.05 margin, Arts Colombo should NOT be borderline
    const resTight = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Arts',
      selectedSubjects: [],
      zScore: 1.6,
      borderlineMargin: 0.05,
    });
    expect(resTight.borderline.find((c) => c.id === '019A')).toBeUndefined();

    // Negative Z-score still matches Dance (Colombo cutoff -0.4587)
    const negRes = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Arts',
      selectedSubjects: [],
      zScore: -0.2,
    });
    const dance = negRes.eligible.find((c) => c.id === '069Y');
    expect(dance).toBeTruthy();
    expect(dance.hasAptitudeTest).toBe(true);
    expect(dance.margin).toBeCloseTo(0.2587, 4);
  });

  it('validates Arts basket combinations', () => {
    expect(validateArtsCombination(['Political Science', 'Geography', 'Sinhala']).valid).toBe(true);
    expect(validateArtsCombination(['Sinhala', 'Tamil', 'English']).valid).toBe(true);
    expect(validateArtsCombination(['Arabic', 'Pali', 'Sanskrit']).valid).toBe(false);
    expect(validateArtsCombination(['Buddhism', 'Buddhist Civilization', 'Geography']).valid).toBe(false);
  });

  it('supports Commerce, ET, and BST presets', () => {
    const comm = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Commerce',
      selectedSubjects: ['Accounting', 'Business Studies', 'Economics'],
      zScore: 1.8,
    });
    const commIds = new Set(comm.all.map((c) => c.id));
    expect(commIds.has('016A')).toBe(true); // Management
    expect(commIds.has('021L-commerce')).toBe(true);
    expect(commIds.has('021L-arts')).toBe(false);
    expect(commIds.has('107L-commerce')).toBe(true);
    expect(commIds.has('107L-science')).toBe(false);

    const et = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Engineering Technology',
      selectedSubjects: ['Engineering Technology', 'Science for Technology', 'Information & Communication Technology'],
      zScore: 2.0,
    });
    const etCodes = new Set(et.all.map((c) => c.courseCode));
    expect(etCodes.has('102')).toBe(true); // ET
    expect(etCodes.has('104')).toBe(true); // ICT Tech stream
    expect(etCodes.has('103')).toBe(false); // BST

    const bst = matchCourses({
      courses,
      district: 'Colombo',
      stream: 'Biosystems Technology',
      selectedSubjects: ['Biosystems Technology', 'Science for Technology', 'Agricultural Science'],
      zScore: 2.0,
    });
    const bstCodes = new Set(bst.all.map((c) => c.courseCode));
    expect(bstCodes.has('103')).toBe(true); // BST
    expect(bstCodes.has('104')).toBe(false); // Missing ICT
    expect(bstCodes.has('102')).toBe(false); // ET
  });

  it('returns empty results and zeroed stats when district or stream is not selected', () => {
    const empty = matchCourses({
      courses,
      district: '',
      stream: '',
      selectedSubjects: [],
      zScore: null,
    });
    expect(empty.all).toEqual([]);
    expect(empty.eligible).toEqual([]);
    expect(empty.borderline).toEqual([]);
    expect(empty.nqc).toEqual([]);
    expect(empty.other).toEqual([]);
    expect(empty.stats.totalStreamCourses).toBe(0);
    expect(empty.stats.eligibleCount).toBe(0);
    expect(empty.stats.highestCutoff).toBeNull();
  });

  it('keeps LANDING_META counts in sync with handbookData.json', () => {
    expect(LANDING_META.totalCourses).toBe(handbookData.courses.length);
    expect(LANDING_META.totalDistricts).toBe(handbookData.districts.length);
    expect(LANDING_META.totalUniversities).toBe(new Set(handbookData.courses.map((c) => c.university)).size);
    expect(LANDING_META.cutoffYear).toBe(handbookData.metadata.cutoffYear);
  });
});
