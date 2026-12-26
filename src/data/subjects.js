/**
 * Canonical A/L Streams, Subject Catalog (including official UGC Arts Baskets),
 * 1-click subject combination presets, and per-course eligibility rules sourced
 * directly from Section 2.2 of the UGC Student Handbook (Academic Year 2025/2026).
 */

export const STREAMS = [
  { id: 'Arts', label: 'Arts', short: 'Arts', description: 'Social Sciences, Languages, Religions & Aesthetics' },
  { id: 'Commerce', label: 'Commerce', short: 'Commerce', description: 'Accounting, Business Studies & Economics' },
  { id: 'Biological Science', label: 'Biological Science', short: 'Bio Science', description: 'Biology, Chemistry, Physics / Agriculture' },
  { id: 'Physical Science', label: 'Physical Science', short: 'Maths / Phys', description: 'Combined Maths, Physics, Chemistry / ICT' },
  { id: 'Engineering Technology', label: 'Engineering Technology', short: 'Eng. Tech (ET)', description: 'ET, SFT & 3rd Tech Subject' },
  { id: 'Biosystems Technology', label: 'Biosystems Technology', short: 'Bio Tech (BST)', description: 'BST, SFT & 3rd Tech Subject' },
];

// Official Arts 4-Basket Classification (Handbook pp. 31-33)
export const ARTS_BASKETS = [
  {
    id: 'basket1',
    name: 'Basket 01 — Social Sciences / Applied Social Studies',
    subjects: [
      'Economics',
      'Geography',
      'History',
      'Home Economics',
      'Agricultural Science',
      'Mathematics',
      'Combined Mathematics',
      'Communication & Media Studies',
      'Information & Communication Technology',
      'Accounting',
      'Business Statistics',
      'Political Science',
      'Logic & Scientific Method',
      'Civil Technology',
      'Electrical, Electronic & Information Technology',
      'Agro Technology',
      'Mechanical Technology',
      'Food Technology',
      'Bio-Resource Technology',
    ],
  },
  {
    id: 'basket2',
    name: 'Basket 02 — Religions & Civilizations',
    subjects: [
      'Buddhism',
      'Hinduism',
      'Christianity',
      'Islam',
      'Buddhist Civilization',
      'Hindu Civilization',
      'Christian Civilization',
      'Islamic Civilization',
      'Greek & Roman Civilization',
    ],
  },
  {
    id: 'basket3',
    name: 'Basket 03 — Aesthetic Studies',
    subjects: [
      'Art',
      'Dancing',
      'Music',
      'Drama & Theatre',
    ],
  },
  {
    id: 'basket4',
    name: 'Basket 04 — Languages (National, Classical & Foreign)',
    subjects: [
      'Sinhala',
      'Tamil',
      'English',
      'Arabic',
      'Pali',
      'Sanskrit',
      'Chinese',
      'French',
      'German',
      'Hindi',
      'Japanese',
      'Malay',
      'Russian',
      'Korean',
    ],
  },
];

export const NATIONAL_LANGUAGES = new Set(['Sinhala', 'Tamil', 'English']);
export const CLASSICAL_LANGUAGES = new Set(['Arabic', 'Pali', 'Sanskrit']);
export const FOREIGN_LANGUAGES = new Set(['Chinese', 'French', 'German', 'Hindi', 'Japanese', 'Malay', 'Russian', 'Korean']);
export const TECH_GROUP_ARTS = new Set([
  'Civil Technology',
  'Electrical, Electronic & Information Technology',
  'Agro Technology',
  'Mechanical Technology',
  'Food Technology',
  'Bio-Resource Technology',
]);

export const RELIGION_PAIRS = [
  ['Buddhism', 'Buddhist Civilization'],
  ['Hinduism', 'Hindu Civilization'],
  ['Christianity', 'Christian Civilization'],
  ['Islam', 'Islamic Civilization'],
];

export const SUBJECTS_BY_STREAM = {
  'Physical Science': [
    'Combined Mathematics',
    'Higher Mathematics',
    'Physics',
    'Chemistry',
    'Information & Communication Technology',
    'Agricultural Science',
    'Biology',
  ],
  'Biological Science': [
    'Biology',
    'Chemistry',
    'Physics',
    'Agricultural Science',
    'Combined Mathematics',
    'Higher Mathematics',
    'Mathematics',
    'Information & Communication Technology',
  ],
  Commerce: [
    'Accounting',
    'Business Studies',
    'Economics',
    'Business Statistics',
    'Information & Communication Technology',
    'Combined Mathematics',
    'Mathematics',
    'Agricultural Science',
    'Geography',
    'History',
    'Political Science',
    'Logic & Scientific Method',
    'German',
    'French',
    'English',
    'Physics',
  ],
  'Engineering Technology': [
    'Engineering Technology',
    'Science for Technology',
    'Information & Communication Technology',
    'Economics',
    'Geography',
    'Home Economics',
    'English',
    'Communication & Media Studies',
    'Art',
    'Business Studies',
    'Agricultural Science',
    'Accounting',
    'Mathematics',
  ],
  'Biosystems Technology': [
    'Biosystems Technology',
    'Science for Technology',
    'Agricultural Science',
    'Information & Communication Technology',
    'Economics',
    'Geography',
    'Home Economics',
    'English',
    'Communication & Media Studies',
    'Art',
    'Business Studies',
    'Accounting',
    'Mathematics',
  ],
  Arts: ARTS_BASKETS.flatMap((b) => b.subjects),
};

export const STREAM_PRESETS = {
  'Physical Science': [
    { label: 'Maths + Physics + Chemistry', subjects: ['Combined Mathematics', 'Physics', 'Chemistry'] },
    { label: 'Maths + Physics + ICT', subjects: ['Combined Mathematics', 'Physics', 'Information & Communication Technology'] },
    { label: 'Maths + Chemistry + ICT', subjects: ['Combined Mathematics', 'Chemistry', 'Information & Communication Technology'] },
  ],
  'Biological Science': [
    { label: 'Bio + Chemistry + Physics', subjects: ['Biology', 'Chemistry', 'Physics'] },
    { label: 'Bio + Chemistry + Agriculture', subjects: ['Biology', 'Chemistry', 'Agricultural Science'] },
  ],
  Commerce: [
    { label: 'Accounting + BS + Economics', subjects: ['Accounting', 'Business Studies', 'Economics'] },
    { label: 'Accounting + Economics + ICT', subjects: ['Accounting', 'Economics', 'Information & Communication Technology'] },
    { label: 'BS + Economics + ICT', subjects: ['Business Studies', 'Economics', 'Information & Communication Technology'] },
    { label: 'Accounting + BS + Bus. Stats', subjects: ['Accounting', 'Business Studies', 'Business Statistics'] },
  ],
  'Engineering Technology': [
    { label: 'ET + SFT + ICT', subjects: ['Engineering Technology', 'Science for Technology', 'Information & Communication Technology'] },
    { label: 'ET + SFT + Geography', subjects: ['Engineering Technology', 'Science for Technology', 'Geography'] },
    { label: 'ET + SFT + Economics', subjects: ['Engineering Technology', 'Science for Technology', 'Economics'] },
    { label: 'ET + SFT + Agriculture', subjects: ['Engineering Technology', 'Science for Technology', 'Agricultural Science'] },
  ],
  'Biosystems Technology': [
    { label: 'BST + SFT + Agriculture', subjects: ['Biosystems Technology', 'Science for Technology', 'Agricultural Science'] },
    { label: 'BST + SFT + ICT', subjects: ['Biosystems Technology', 'Science for Technology', 'Information & Communication Technology'] },
    { label: 'BST + SFT + Geography', subjects: ['Biosystems Technology', 'Science for Technology', 'Geography'] },
  ],
  Arts: [
    { label: 'Pol. Science + Geography + Sinhala', subjects: ['Political Science', 'Geography', 'Sinhala'] },
    { label: 'Economics + Geography + Pol. Science', subjects: ['Economics', 'Geography', 'Political Science'] },
    { label: 'History + Geography + Buddhist Civ.', subjects: ['History', 'Geography', 'Buddhist Civilization'] },
    { label: 'Economics + Geography + ICT', subjects: ['Economics', 'Geography', 'Information & Communication Technology'] },
    { label: 'Pol. Science + Geography + Maths', subjects: ['Political Science', 'Geography', 'Mathematics'] },
    { label: 'Music + History + Sinhala', subjects: ['Music', 'History', 'Sinhala'] },
  ],
};

// Reusable subject lists from Section 2.2
const ALL_STREAMS = STREAMS.map((s) => s.id);
const BIO_THIRD_AGRI_MATH = ['Agricultural Science', 'Higher Mathematics', 'Mathematics', 'Combined Mathematics', 'Physics'];
const BIO_THIRD_NO_AGRI = ['Higher Mathematics', 'Mathematics', 'Combined Mathematics', 'Physics'];
const PHYS_THIRD_NO_ICT = ['Agricultural Science', 'Combined Mathematics', 'Biology', 'Higher Mathematics', 'Chemistry', 'Physics'];
const PHYS_THIRD_WITH_ICT = [...PHYS_THIRD_NO_ICT, 'Information & Communication Technology'];
const CS_POOL = ['Combined Mathematics', 'Higher Mathematics', 'Mathematics', 'Physics', 'Chemistry', 'Information & Communication Technology'];
const COMMERCE_OPT_THIRD = ['Agricultural Science', 'Business Statistics', 'Combined Mathematics', 'Mathematics', 'Political Science', 'Logic & Scientific Method', 'Information & Communication Technology', 'Geography', 'German', 'History', 'English', 'French'];
const TECH_OPT_THIRD = ['Economics', 'Geography', 'Home Economics', 'English', 'Communication & Media Studies', 'Information & Communication Technology', 'Art', 'Business Studies', 'Agricultural Science', 'Accounting', 'Mathematics'];
const LAW_LIST_A = ['Accounting', 'Political Science', 'Agricultural Science', 'Geography', 'Biology', 'Higher Mathematics', 'Business Statistics', 'History', 'Business Studies', 'Logic & Scientific Method', 'Chemistry', 'Economics', 'Physics', 'Mathematics', 'Combined Mathematics', 'Communication & Media Studies', 'Information & Communication Technology'];
const ITM_LIST = ['Higher Mathematics', 'Combined Mathematics', 'Mathematics', 'Physics', 'Chemistry', 'Accounting', 'Business Statistics', 'Information & Communication Technology'];
const PM_LIST = ['Accounting', 'Business Studies', 'Business Statistics', 'Economics', 'Geography', 'Information & Communication Technology', 'Mathematics', 'Combined Mathematics', 'Biology', 'Agricultural Science', 'Engineering Technology', 'Biosystems Technology'];
const QS_LIST_B = ['Accounting', 'Economics', 'Business Statistics', 'Business Studies', 'Physics', 'Chemistry', 'Information & Communication Technology'];
const URBAN_LIST_A = ['Combined Mathematics', 'Chemistry', 'Physics', 'Biology'];
const URBAN_LIST_B = ['Accounting', 'Agricultural Science', 'Business Studies', 'Business Statistics', 'Information & Communication Technology', 'Economics', 'Political Science', 'Geography', 'Higher Mathematics', 'Logic & Scientific Method', 'Mathematics', 'Biosystems Technology', 'Science for Technology', 'Engineering Technology'];
const ARCH_LIST_A = ['Art', 'Chemistry', 'Higher Mathematics', 'Biology', 'Combined Mathematics', 'Physics', 'Geography'];
const LANDSCAPE_LIST_A = ['Art', 'Geography', 'Biology', 'Higher Mathematics', 'Chemistry', 'Physics', 'Combined Mathematics', 'Agricultural Science'];
const FIN_ENG_THIRD = ['Business Studies', 'Combined Mathematics', 'Information & Communication Technology', 'History', 'Business Statistics', 'Political Science', 'Agricultural Science', 'Physics', 'Geography', 'Logic & Scientific Method'];

/**
 * Per-course eligibility rules keyed by 3-digit UGC Course Code.
 * Every rule mirrors Section 2.2 of the 2025/2026 UGC Student Handbook.
 */
export const COURSE_RULES = {
  // === BIOLOGICAL SCIENCE STREAM ===
  '001': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    gradeNote: "Min two 'C' & one 'S' in Bio, Chem, Physics",
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '002': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '003': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '004': {
    streams: ['Biological Science'],
    subjectRule: { type: 'bioAgriCombo' },
    subjectSummary: 'Bio, Chem + Physics/Agri (or Chem + Phys/Maths + Bio/Agri)',
  },
  '005': {
    streams: ['Biological Science'],
    subjectRule: { type: 'bioAgriCombo' },
    subjectSummary: 'Bio, Chem + Physics/Agri (or Chem + Phys/Maths + Bio/Agri)',
  },
  '006': {
    streams: ['Biological Science'],
    subjectRule: { type: 'twoPlusPool', required: ['Biology', 'Chemistry'], pool: BIO_THIRD_AGRI_MATH },
    subjectSummary: 'Biology + Chemistry + (Physics / Agriculture / Maths)',
  },
  '007': {
    streams: ['Biological Science'],
    subjectRule: { type: 'twoPlusPool', required: ['Biology', 'Chemistry'], pool: BIO_THIRD_AGRI_MATH },
    subjectSummary: 'Biology + Chemistry + (Physics / Agriculture / Maths)',
  },
  '032': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '033': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '035': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '036': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '037': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics (min height 4\'10")',
  },
  '039': {
    streams: ['Biological Science'],
    subjectRule: { type: 'bioAgriCombo' },
    subjectSummary: 'Bio, Chem + Physics/Agri (or Chem + Phys/Maths + Bio/Agri)',
  },
  '050': {
    streams: ['Biological Science'],
    subjectRule: { type: 'twoPlusPool', required: ['Biology', 'Chemistry'], pool: BIO_THIRD_AGRI_MATH },
    subjectSummary: 'Biology + Chemistry + (Physics / Agriculture / Maths)',
  },
  '051': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    gradeNote: "Min 'C' in Chemistry, 'S' in Physics & Biology",
    subjectSummary: 'Biology + Chemistry (C) + Physics',
  },
  '052': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '053': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '054': {
    streams: ['Biological Science', 'Physical Science'],
    subjectRule: { type: 'twoPlusPool', required: ['Physics', 'Chemistry'], pool: ['Biology', 'Mathematics', 'Higher Mathematics', 'Combined Mathematics'] },
    subjectSummary: 'Physics + Chemistry + (Biology / Maths / Combined Maths)',
  },
  '055': {
    streams: ['Biological Science'],
    subjectRule: { type: 'twoPlusPool', required: ['Biology', 'Chemistry'], pool: BIO_THIRD_AGRI_MATH },
    subjectSummary: 'Biology + Chemistry + (Physics / Agriculture / Maths)',
  },
  '058': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '062': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '067': {
    streams: ['Biological Science'],
    subjectRule: { type: 'twoPlusPool', required: ['Biology', 'Chemistry'], pool: BIO_THIRD_AGRI_MATH },
    subjectSummary: 'Biology + Chemistry + (Physics / Agriculture / Maths)',
  },
  '073': {
    streams: ['Biological Science'],
    subjectRule: { type: 'twoPlusPool', required: ['Biology', 'Chemistry'], pool: BIO_THIRD_AGRI_MATH },
    subjectSummary: 'Biology + Chemistry + (Physics / Agriculture / Maths)',
  },
  '083': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '086': {
    streams: ['Biological Science'],
    subjectRule: {
      type: 'oneOfCombos',
      combos: [
        ['Biology', 'Chemistry', 'Physics'],
        ['Biology', 'Chemistry', 'Agricultural Science'],
      ],
    },
    subjectSummary: 'Biology + Chemistry + (Physics or Agricultural Science)',
  },
  '087': {
    streams: ['Biological Science'],
    subjectRule: { type: 'bioAgriCombo' },
    subjectSummary: 'Bio, Chem + Physics/Agri (or Chem + Phys/Maths + Bio/Agri)',
  },
  '088': {
    streams: ['Biological Science'],
    subjectRule: { type: 'twoPlusPool', required: ['Biology', 'Chemistry'], pool: BIO_THIRD_AGRI_MATH },
    subjectSummary: 'Biology + Chemistry + (Physics / Agriculture / Maths)',
  },
  '093': {
    streams: ['Biological Science'],
    subjectRule: { type: 'bioAgriCombo' },
    subjectSummary: 'Bio, Chem + Physics/Agri (or Chem + Phys/Maths + Bio/Agri)',
  },
  '094': {
    streams: ['Biological Science'],
    subjectRule: { type: 'twoPlusPool', required: ['Biology', 'Chemistry'], pool: BIO_THIRD_AGRI_MATH },
    subjectSummary: 'Biology + Chemistry + (Physics / Agriculture / Maths)',
  },
  '095': {
    streams: ['Biological Science'],
    subjectRule: { type: 'twoPlusPool', required: ['Biology', 'Chemistry'], pool: BIO_THIRD_AGRI_MATH },
    subjectSummary: 'Biology + Chemistry + (Physics / Agriculture / Maths)',
  },
  '115': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '116': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },
  '118': {
    streams: ['Biological Science', 'Physical Science'],
    subjectRule: {
      type: 'oneOfCombos',
      combos: [
        ['Chemistry', 'Physics', 'Biology'],
        ['Chemistry', 'Physics', 'Combined Mathematics'],
      ],
    },
    subjectSummary: 'Chemistry + Physics + (Biology or Combined Maths)',
  },
  '129': {
    streams: ['Biological Science'],
    subjectRule: { type: 'streamOnly', allowed: ['Biological Science'] },
    subjectSummary: 'Any 3 subjects in Biological Science Stream',
  },
  '130': {
    streams: ['Biological Science'],
    subjectRule: { type: 'streamOnly', allowed: ['Biological Science'] },
    subjectSummary: 'Any 3 subjects in Biological Science Stream',
  },
  '138': {
    streams: ['Biological Science'],
    subjectRule: { type: 'allOf', subjects: ['Biology', 'Chemistry', 'Physics'] },
    subjectSummary: 'Biology + Chemistry + Physics',
  },

  // === PHYSICAL SCIENCE STREAM ===
  '008': {
    streams: ['Physical Science'],
    subjectRule: { type: 'allOf', subjects: ['Combined Mathematics', 'Physics', 'Chemistry'] },
    subjectSummary: 'Combined Maths + Physics + Chemistry',
  },
  '009': {
    streams: ['Physical Science'],
    subjectRule: { type: 'allOf', subjects: ['Combined Mathematics', 'Physics', 'Chemistry'] },
    subjectSummary: 'Combined Maths + Physics + Chemistry',
  },
  '010': {
    streams: ['Physical Science'],
    subjectRule: { type: 'allOf', subjects: ['Combined Mathematics', 'Physics', 'Chemistry'] },
    subjectSummary: 'Combined Maths + Physics + Chemistry',
  },
  '012': {
    streams: ['Physical Science'],
    subjectRule: {
      type: 'allFromPoolWithAtLeastOne',
      pool: CS_POOL,
      mustHaveAny: ['Combined Mathematics', 'Physics', 'Higher Mathematics'],
    },
    gradeNote: "Min 'C' in Combined Maths, Physics, or Higher Maths",
    subjectSummary: 'Combined Maths/Physics/Higher Maths (C) + 2 from Maths/Phys/Chem/ICT',
  },
  '013': {
    streams: ['Physical Science'],
    subjectRule: {
      type: 'physSciRule',
      thirdPool: PHYS_THIRD_NO_ICT,
    },
    subjectSummary: 'Combined/Higher Maths + Physics/Chem + (no ICT as 3rd)',
  },
  '015': {
    streams: ['Physical Science'],
    subjectRule: {
      type: 'physSciRule',
      thirdPool: PHYS_THIRD_WITH_ICT,
    },
    subjectSummary: 'Combined/Higher Maths + Physics/Chem + 3rd (incl. ICT / Agri)',
  },
  '057': {
    streams: ['Physical Science'],
    subjectRule: { type: 'allOf', subjects: ['Combined Mathematics', 'Physics', 'Chemistry'] },
    subjectSummary: 'Combined Maths + Physics + Chemistry',
  },
  '059': {
    streams: ['Physical Science'],
    subjectRule: {
      type: 'twoPlusPoolCount',
      required: ['Combined Mathematics'],
      pool: ['Higher Mathematics', 'Physics', 'Chemistry', 'Information & Communication Technology'],
      poolCount: 2,
    },
    subjectSummary: 'Combined Maths + 2 of (Higher Maths, Physics, Chem, ICT)',
  },
  '060': {
    streams: ['Physical Science'],
    subjectRule: {
      type: 'twoPlusPoolCount',
      required: ['Combined Mathematics'],
      pool: ['Biology', 'Chemistry', 'Physics', 'Agricultural Science', 'Mathematics', 'Higher Mathematics', 'Information & Communication Technology'],
      poolCount: 2,
    },
    subjectSummary: 'Combined Maths + 2 of (Bio, Chem, Phys, Agri, Maths, ICT)',
  },
  '108': {
    streams: ['Physical Science'],
    subjectRule: { type: 'allOf', subjects: ['Combined Mathematics', 'Physics', 'Information & Communication Technology'] },
    subjectSummary: 'Combined Maths + Physics + ICT',
  },
  '117': {
    streams: ['Physical Science'],
    subjectRule: {
      type: 'allFromPoolWithAtLeastOne',
      pool: CS_POOL,
      mustHaveAny: ['Combined Mathematics', 'Physics', 'Higher Mathematics'],
    },
    gradeNote: "Min 'C' in Combined Maths, Physics, or Higher Maths",
    subjectSummary: 'Combined Maths/Physics/Higher Maths (C) + 2 from Maths/Phys/Chem/ICT',
  },
  '119': {
    streams: ['Physical Science'],
    subjectRule: {
      type: 'ecsRule',
    },
    gradeNote: "Min 'C' in Combined Maths, Physics, or Higher Maths",
    subjectSummary: 'Physics + Combined/Higher Maths + (Chem or ICT)',
  },
  '136': {
    streams: ['Physical Science'],
    subjectRule: {
      type: 'allFromPoolWithAtLeastOne',
      pool: ['Combined Mathematics', 'Physics', 'Higher Mathematics', 'Chemistry', 'Information & Communication Technology'],
      mustHaveAny: ['Combined Mathematics', 'Physics', 'Higher Mathematics'],
    },
    gradeNote: "Min 'C' in Combined Maths, Physics, or Higher Maths",
    subjectSummary: 'Combined Maths/Physics/Higher Maths (C) + 2 from Maths/Phys/Chem/ICT',
  },
  '143': {
    streams: ['Physical Science'],
    subjectRule: { type: 'allOf', subjects: ['Combined Mathematics', 'Physics', 'Chemistry'] },
    subjectSummary: 'Combined Maths + Physics + Chemistry',
  },

  // === COMMERCE STREAM ===
  '016': {
    streams: ['Commerce'],
    subjectRule: { type: 'commerceCore' },
    subjectSummary: 'Accounting + BS + Econ (or 2 of those + approved 3rd)',
  },
  '017': {
    streams: ['Commerce'],
    subjectRule: { type: 'commerceCore' },
    subjectSummary: 'Accounting + BS + Econ (or 2 of those + approved 3rd)',
  },
  '018': {
    streams: ['Commerce'],
    subjectRule: { type: 'commerceCore' },
    subjectSummary: 'Accounting + BS + Econ (or 2 of those + approved 3rd)',
  },
  '028': {
    streams: ['Commerce'],
    subjectRule: { type: 'commerceCore' },
    subjectSummary: 'Accounting + BS + Econ (or 2 of those + approved 3rd)',
  },
  '077': {
    streams: ['Commerce'],
    subjectRule: { type: 'bisRule' },
    subjectSummary: 'BS + Econ + Acc (or 2 of those + ICT / Combined Maths / Logic / Bus. Stats / Physics)',
  },
  '127': {
    streams: ['Commerce'],
    subjectRule: { type: 'aisRule' },
    subjectSummary: 'Accounting + (Econ or BS) + (Bus. Stats or ICT)',
  },
  '133': {
    streams: ['Commerce'],
    subjectRule: { type: 'twoPlusPool', required: ['Accounting', 'Economics'], pool: ['Business Studies', ...COMMERCE_OPT_THIRD] },
    subjectSummary: 'Accounting + Economics + 1 Commerce subject',
  },

  // === ARTS STREAM ===
  '019': {
    streams: ['Arts'],
    subjectRule: { type: 'artsBasket' },
    subjectSummary: '3 Arts Stream subjects (valid basket combination)',
  },
  '020': {
    streams: ['Arts'],
    subjectRule: { type: 'artsSripalee' },
    subjectSummary: 'Arts Stream (max 2 Languages, 1 Rel/Civ, 1 Tech, 1 of Acc/Stats/Econ)',
  },
  '041': {
    streams: ['Arts'],
    subjectRule: { type: 'artsSripalee' },
    subjectSummary: 'Arts Stream (max 2 Languages, 1 Rel/Civ, 1 Tech, 1 of Acc/Stats/Econ)',
  },
  '021': {
    streams: ['Arts', 'Commerce'],
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Arts (55%) or Commerce Stream (45%)',
  },
  '029': {
    streams: ['Arts', 'Commerce', 'Biological Science', 'Physical Science', 'Engineering Technology', 'Biosystems Technology'],
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: ['Sinhala', 'Tamil', 'English'] },
    gradeNote: "Min 'C' in A/L Sinhala, Tamil, or English",
    subjectSummary: 'Any 3 A/L subjects incl. Sinhala, Tamil, or English (C)',
  },
  '031': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (all streams)',
  },
  '063': {
    streams: ['Arts'],
    subjectRule: { type: 'includesAny', subjects: ['Islam', 'Islamic Civilization'] },
    subjectSummary: 'Any 3 A/L subjects incl. Islam or Islamic Civilization',
  },
  '068': {
    streams: ['Arts'],
    subjectRule: { type: 'includesAny', subjects: ['Music'] },
    gradeNote: "Min 'C' grade in A/L Music",
    subjectSummary: 'Requires A/L Music (min C) + any 2 subjects',
  },
  '069': {
    streams: ['Arts'],
    subjectRule: { type: 'includesAny', subjects: ['Dancing'] },
    gradeNote: "Min 'C' grade in A/L Dancing",
    subjectSummary: 'Requires A/L Dancing (min C) + any 2 subjects',
  },
  '070': {
    streams: ['Arts'],
    subjectRule: { type: 'includesAny', subjects: ['Art'] },
    gradeNote: "Min 'C' grade in A/L Art",
    subjectSummary: 'Requires A/L Art (min C) + any 2 subjects',
  },
  '071': {
    streams: ['Arts'],
    subjectRule: { type: 'includesAny', subjects: ['Drama & Theatre'] },
    gradeNote: "Min 'C' grade in A/L Drama & Theatre",
    subjectSummary: 'Requires A/L Drama & Theatre (min C) + any 2 subjects',
  },
  '072': {
    streams: ['Arts'],
    subjectRule: { type: 'includesAny', subjects: ['Art', 'Information & Communication Technology', 'Dancing', 'Music', 'Drama & Theatre'] },
    subjectSummary: 'Arts Aesthetic / Visual & Tech Arts eligibility + Aptitude Test',
  },
  '084': {
    streams: ['Arts'],
    subjectRule: { type: 'includesAny', subjects: ['Arabic'] },
    subjectSummary: 'Requires A/L Arabic + any 2 subjects',
  },
  '085': {
    streams: ['Arts'],
    subjectRule: { type: 'includesAny', subjects: ['Art'] },
    gradeNote: "Min 'C' grade in A/L Art",
    subjectSummary: 'Requires A/L Art (min C) + any 2 subjects',
  },
  '105': {
    streams: ['Arts'],
    subjectRule: { type: 'includesAny', subjects: ['English'] },
    subjectSummary: 'Requires A/L English (min S) + any 2 subjects',
  },
  '112': {
    streams: ['Arts'],
    subjectRule: { type: 'artsBasket' },
    subjectSummary: 'Any 3 valid Arts Stream subjects',
  },
  '128': {
    streams: ['Arts'],
    subjectRule: { type: 'artsBasket' },
    subjectSummary: 'Any 3 valid Arts Stream subjects (+ O/L Maths C)',
  },

  // === TECHNOLOGY STREAMS ===
  '102': {
    streams: ['Engineering Technology'],
    subjectRule: { type: 'twoPlusPool', required: ['Engineering Technology', 'Science for Technology'], pool: TECH_OPT_THIRD },
    subjectSummary: 'ET + SFT + approved 3rd Technology subject',
  },
  '103': {
    streams: ['Biosystems Technology'],
    subjectRule: { type: 'twoPlusPool', required: ['Biosystems Technology', 'Science for Technology'], pool: TECH_OPT_THIRD },
    subjectSummary: 'BST + SFT + approved 3rd Technology subject',
  },
  '104': {
    streams: ['Engineering Technology', 'Biosystems Technology'],
    isMultiStream: true,
    subjectRule: {
      type: 'oneOfTwoFirst',
      requiredAny: ['Engineering Technology', 'Biosystems Technology'],
      requiredAll: ['Science for Technology', 'Information & Communication Technology'],
    },
    subjectSummary: 'ICT + SFT + (ET or BST)',
  },

  // === MULTI-STREAM COURSES (Section 2.2.8) ===
  '011': {
    streams: ['Physical Science', 'Commerce'],
    isMultiStream: true,
    subjectRule: {
      type: 'onePlusPool',
      mustHaveAny: ['Combined Mathematics', 'Higher Mathematics'],
      pool: QS_LIST_B,
    },
    subjectSummary: 'Combined/Higher Maths + 2 from Acc/Econ/BS/Stats/Phys/Chem/ICT',
  },
  '014': {
    streams: ['Physical Science'],
    subjectRule: { type: 'allOfSome', required: ['Physics', 'Combined Mathematics'] },
    subjectSummary: 'Physics + Combined Maths + any 3rd subject',
  },
  '022': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (Commerce quota & All-Stream quota)',
  },
  '023': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: ARCH_LIST_A },
    subjectSummary: 'At least 1 of (Art, Geo, Bio, Chem, Phys, Combined/Higher Maths)',
  },
  '024': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (+ Aptitude Test & O/L requirements)',
  },
  '025': {
    streams: ['Arts', 'Commerce', 'Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: LAW_LIST_A },
    gradeNote: "Min two 'C' grades & one 'S' grade",
    subjectSummary: 'At least 1 subject from Law List A (Pol. Sci, Econ, Acc, Bio, Phys, Maths, etc.)',
  },
  '026': {
    streams: ['Physical Science', 'Biological Science', 'Commerce', 'Arts'],
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: ['Higher Mathematics', 'Combined Mathematics', 'Mathematics', 'Physics'] },
    gradeNote: "Min 'C' in Higher Maths, Combined Maths, Maths, or Physics",
    subjectSummary: '3 passes incl. Higher Maths/Combined Maths/Maths/Physics (C)',
  },
  '027': {
    streams: ['Physical Science', 'Biological Science', 'Commerce', 'Arts'],
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: ['Higher Mathematics', 'Combined Mathematics', 'Mathematics', 'Physics'] },
    gradeNote: "Min 'C' in Higher Maths, Combined Maths, Maths, or Physics",
    subjectSummary: 'Incl. Higher Maths/Combined Maths/Maths/Physics (C) in Bio/Phys/Commerce/Arts',
  },
  '030': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'urbanRule' },
    subjectSummary: 'At least 1 of (Combined Maths, Chem, Phys, Bio) + approved subjects',
  },
  '034': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (+ Aptitude Test & O/L C in Eng/Maths/Sci)',
  },
  '038': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: ['Combined Mathematics', 'Physics', 'Information & Communication Technology'] },
    gradeNote: "Min 'C' in Combined Maths, Physics, or ICT",
    subjectSummary: 'Combined Maths, Physics, or ICT (C) + any 2 subjects',
  },
  '056': {
    streams: ['Physical Science', 'Commerce'],
    isMultiStream: true,
    subjectRule: { type: 'facilitiesMgmtRule' },
    subjectSummary: 'Combined Maths + Phys + Chem OR Commerce stream (Acc + BS/Econ + 3rd)',
  },
  '064': {
    streams: ['Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: {
      type: 'comboOrPhys',
      bioPool: BIO_THIRD_AGRI_MATH,
      physThirdPool: PHYS_THIRD_NO_ICT,
    },
    subjectSummary: 'Bio + Chem + (Phys/Agri/Maths) OR Phys Sci (no ICT as 3rd)',
  },
  '065': {
    streams: ['Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: {
      type: 'comboOrPhys',
      bioPool: BIO_THIRD_NO_AGRI,
      physThirdPool: ['Combined Mathematics', 'Biology', 'Higher Mathematics', 'Chemistry', 'Physics', 'Information & Communication Technology'],
    },
    subjectSummary: 'Bio + Chem + Phys/Maths (no Agri) OR Phys Sci (incl. ICT)',
  },
  '066': {
    streams: ['Commerce', 'Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: { type: 'streamOnly', allowed: ['Commerce', 'Biological Science', 'Physical Science'] },
    subjectSummary: 'Any 3 subjects in Commerce, Bio Science, or Physical Science',
  },
  '075': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: ['Combined Mathematics', 'Physics', 'Information & Communication Technology'] },
    gradeNote: "Min 'C' in Combined Maths, Physics, or ICT",
    subjectSummary: 'Combined Maths, Physics, or ICT (C) + any 2 subjects',
  },
  '076': {
    streams: ['Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: {
      type: 'oneOfCombos',
      combos: [
        ['Biology', 'Chemistry', 'Physics'],
        ['Combined Mathematics', 'Chemistry', 'Physics'],
      ],
    },
    subjectSummary: 'Bio + Chem + Physics OR Combined Maths + Chem + Physics',
  },
  '079': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (all streams)',
  },
  '081': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (+ Practical Test)',
  },
  '082': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (+ Practical Test)',
  },
  '090': {
    streams: ['Commerce', 'Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: { type: 'streamOnly', allowed: ['Commerce', 'Biological Science', 'Physical Science'] },
    subjectSummary: 'Any 3 subjects in Commerce, Bio Science, or Physical Science',
  },
  '091': {
    streams: ['Physical Science', 'Commerce', 'Arts', 'Biological Science'],
    isMultiStream: true,
    subjectRule: { type: 'minCountFromPool', pool: ITM_LIST, count: 2 },
    gradeNote: "Min 'C' in 2 subjects from Maths/Phys/Chem/Acc/Stats/ICT",
    subjectSummary: 'At least 2 subjects from Maths/Phys/Chem/Acc/Stats/ICT (min C)',
  },
  '092': {
    streams: ['Commerce', 'Biological Science', 'Physical Science', 'Arts'],
    isMultiStream: true,
    subjectRule: { type: 'tourismRule' },
    subjectSummary: 'Commerce/Bio/Phys OR Arts incl. Economics, Geography, or Business Stats',
  },
  '096': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: ['Combined Mathematics', 'Physics', 'Information & Communication Technology'] },
    gradeNote: "Min 'C' in Combined Maths, Physics, or ICT",
    subjectSummary: 'Combined Maths, Physics, or ICT (C) + any 2 subjects',
  },
  '097': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: LANDSCAPE_LIST_A },
    subjectSummary: 'At least 1 of (Art, Geo, Bio, Chem, Phys, Agri, Combined/Higher Maths)',
  },
  '098': {
    streams: ['Arts', 'Commerce', 'Biological Science', 'Physical Science', 'Engineering Technology', 'Biosystems Technology'],
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: ['Sinhala', 'Tamil'] },
    gradeNote: "Min 'C' in A/L Sinhala or Tamil + O/L English/Sin/Tam (B) or A/L English",
    subjectSummary: 'Requires A/L Sinhala or Tamil (C) + language grade condition',
  },
  '099': {
    streams: ['Physical Science'],
    subjectRule: {
      type: 'twoPlusPool',
      required: ['Combined Mathematics', 'Physics'],
      pool: ['Chemistry', 'Higher Mathematics', 'Information & Communication Technology'],
    },
    subjectSummary: 'Combined Maths + Physics + (Chem / Higher Maths / ICT)',
  },
  '100': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (+ Aptitude Test)',
  },
  '101': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'minCountFromPool', pool: PM_LIST, count: 2 },
    gradeNote: "Min 'C' in 2 subjects from Acc/BS/Econ/Geo/ICT/Maths/Bio/Agri/ET/BST",
    subjectSummary: 'At least 2 subjects from Acc/BS/Econ/Geo/ICT/Maths/Bio/Agri/ET/BST',
  },
  '106': {
    streams: ['Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: {
      type: 'oneOfCombos',
      combos: [
        ['Biology', 'Chemistry', 'Physics'],
        ['Combined Mathematics', 'Chemistry', 'Physics'],
      ],
    },
    subjectSummary: 'Bio + Chem + Physics OR Combined Maths + Chem + Physics',
  },
  '107': {
    streams: ['Biological Science', 'Physical Science', 'Commerce'],
    isMultiStream: true,
    subjectRule: { type: 'fbmRule' },
    subjectSummary: 'Bio/Phys (3 of Chem, Bio, Phys, C.Maths, Agri) OR Commerce (BS+Econ+Acc)',
  },
  '109': {
    streams: ['Physical Science', 'Commerce'],
    isMultiStream: true,
    subjectRule: { type: 'streamOnly', allowed: ['Physical Science', 'Commerce'] },
    subjectSummary: 'Physical Science or Commerce (or 2 from either + ICT)',
  },
  '110': {
    streams: ['Commerce', 'Arts'],
    isMultiStream: true,
    subjectRule: { type: 'twoPlusPool', required: ['Economics', 'Accounting'], pool: FIN_ENG_THIRD },
    subjectSummary: 'Economics + Accounting + approved 3rd (BS/Maths/ICT/History/etc.)',
  },
  '111': {
    streams: ['Arts', 'Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: { type: 'streamOnly', allowed: ['Arts', 'Biological Science', 'Physical Science'] },
    subjectSummary: 'Any 3 subjects in Arts, Bio Science, or Physical Science',
  },
  '113': {
    streams: ['Physical Science', 'Arts', 'Commerce'],
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: ['Combined Mathematics'] },
    subjectSummary: 'Combined Mathematics + any 2 other subjects',
  },
  '114': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (all streams)',
  },
  '131': {
    streams: ['Arts', 'Commerce'],
    isMultiStream: true,
    subjectRule: { type: 'includesAny', subjects: ['Economics'] },
    gradeNote: "Min 'B' grade in A/L Economics",
    subjectSummary: 'Economics (min B) + 2 other Arts or Commerce subjects',
  },
  '132': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (+ O/L English C & Maths C)',
  },
  '134': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (all streams)',
  },
  '135': {
    streams: ['Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: {
      type: 'oneOfCombos',
      combos: [
        ['Biology', 'Chemistry', 'Physics'],
        ['Biology', 'Chemistry', 'Agricultural Science'],
        ['Combined Mathematics', 'Chemistry', 'Physics'],
      ],
    },
    subjectSummary: 'Bio + Chem + (Phys/Agri) OR Combined Maths + Chem + Phys',
  },
  '137': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (+ O/L Sin C, Eng S, Maths C, Sci C)',
  },
  '139': {
    streams: ['Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: {
      type: 'oneOfCombos',
      combos: [
        ['Biology', 'Chemistry', 'Physics'],
        ['Combined Mathematics', 'Chemistry', 'Physics'],
      ],
    },
    subjectSummary: 'Bio + Chem + Physics OR Combined Maths + Chem + Physics',
  },
  '141': {
    streams: ALL_STREAMS,
    isMultiStream: true,
    subjectRule: { type: 'anyThree' },
    subjectSummary: 'Any 3 A/L subjects (+ Practical Test)',
  },
  '142': {
    streams: ['Arts', 'Biological Science', 'Physical Science'],
    isMultiStream: true,
    subjectRule: { type: 'streamOnly', allowed: ['Arts', 'Biological Science', 'Physical Science'] },
    subjectSummary: 'Any 3 subjects in Arts, Bio Science, or Physical Science',
  },
};

export const COMMERCE_OPT_THIRD_SET = new Set(COMMERCE_OPT_THIRD);
export const URBAN_LIST_A_SET = new Set(URBAN_LIST_A);
export const URBAN_LIST_B_SET = new Set(URBAN_LIST_B);
export const ARTS_BASKET_1_SET = new Set(ARTS_BASKETS[0].subjects);
export const ARTS_BASKET_2_SET = new Set(ARTS_BASKETS[1].subjects);
export const ARTS_BASKET_3_SET = new Set(ARTS_BASKETS[2].subjects);
export const ARTS_BASKET_4_SET = new Set(ARTS_BASKETS[3].subjects);
