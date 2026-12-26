import {
  ARTS_BASKET_1_SET,
  ARTS_BASKET_2_SET,
  ARTS_BASKET_3_SET,
  ARTS_BASKET_4_SET,
  CLASSICAL_LANGUAGES,
  COMMERCE_OPT_THIRD_SET,
  COURSE_RULES,
  FOREIGN_LANGUAGES,
  NATIONAL_LANGUAGES,
  RELIGION_PAIRS,
  TECH_GROUP_ARTS,
  URBAN_LIST_A_SET,
  URBAN_LIST_B_SET,
} from '../data/subjects.js';

/**
 * Validate an Arts 3-subject combination against Section 2.2.1.1 basket rules (pp. 31-34).
 * Returns { valid: boolean, warnings: string[] }.
 */
export function validateArtsCombination(subjects) {
  if (!subjects || subjects.length !== 3) {
    return { valid: true, warnings: [] };
  }

  const warnings = [];
  const s = new Set(subjects);

  const b1 = subjects.filter((x) => ARTS_BASKET_1_SET.has(x));
  const b2 = subjects.filter((x) => ARTS_BASKET_2_SET.has(x));
  const b3 = subjects.filter((x) => ARTS_BASKET_3_SET.has(x));
  const b4 = subjects.filter((x) => ARTS_BASKET_4_SET.has(x));
  const natLang = subjects.filter((x) => NATIONAL_LANGUAGES.has(x));
  const clsLang = subjects.filter((x) => CLASSICAL_LANGUAGES.has(x));
  const forLang = subjects.filter((x) => FOREIGN_LANGUAGES.has(x));
  const techCount = subjects.filter((x) => TECH_GROUP_ARTS.has(x)).length;

  // Max 1 technological subject
  if (techCount > 1) {
    warnings.push('Only 1 technological subject can be offered in the Arts Stream.');
  }

  // Basket 2: max 2, and cannot combine religion with its own civilization
  if (b2.length > 2) {
    warnings.push('Maximum 2 subjects are allowed from Religions & Civilizations (Basket 02).');
  }
  for (const [rel, civ] of RELIGION_PAIRS) {
    if (s.has(rel) && s.has(civ)) {
      warnings.push(`Cannot offer both ${rel} and ${civ} together.`);
    }
  }

  // Basket 3: max 2 subjects
  if (b3.length > 2) {
    warnings.push('Maximum 2 subjects are allowed from Aesthetic Studies (Basket 03).');
  }

  // Classical / Foreign language limits
  if (clsLang.length === 3) {
    warnings.push('Cannot select 3 Classical Languages (Arabic, Pali, Sanskrit). Maximum is 2.');
  }
  if (forLang.length === 3) {
    warnings.push('Cannot select 3 Foreign Languages. Maximum is 2.');
  }

  // Basket 1 requirement & its 3 exemptions
  const exemption1 = natLang.length === 3;
  const exemption2 = natLang.length >= 1 && clsLang.length >= 1 && b4.length === 3 && clsLang.length <= 2;
  const exemption3 = b4.length === 2 && (b2.length === 1 || b3.length === 1);

  if (b1.length === 0 && !exemption1 && !exemption2 && !exemption3) {
    warnings.push(
      'Arts usually requires at least 1 subject from Basket 01 (Social Sciences), unless using a language exemption (3 National, National+Classical, or 2 Languages + Religion/Aesthetic).',
    );
  }

  return { valid: warnings.length === 0, warnings };
}

function hasAll(selectedSet, required) {
  return required.every((sub) => selectedSet.has(sub));
}

function hasSameSet(selectedSet, combo) {
  return combo.length === selectedSet.size && combo.every((sub) => selectedSet.has(sub));
}

function checkBioAgriCombo(s) {
  // (i) Chem, Phys, Bio
  if (hasAll(s, ['Chemistry', 'Physics', 'Biology'])) return true;
  // (ii) Chem; Phys or Maths/Combined Maths; Bio or Agri
  if (
    s.has('Chemistry') &&
    (s.has('Physics') || s.has('Mathematics') || s.has('Combined Mathematics')) &&
    (s.has('Biology') || s.has('Agricultural Science'))
  ) {
    // make sure all 3 are distinct matching slots
    const rest = [...s].filter((x) => x !== 'Chemistry');
    const matchPM = rest.some((x) => ['Physics', 'Mathematics', 'Combined Mathematics'].includes(x));
    const matchBA = rest.some((x) => ['Biology', 'Agricultural Science'].includes(x));
    if (matchPM && matchBA) {
      // ensure one can cover PM and a different one covers BA
      for (const a of rest) {
        for (const b of rest) {
          if (a === b) continue;
          if (['Physics', 'Mathematics', 'Combined Mathematics'].includes(a) && ['Biology', 'Agricultural Science'].includes(b)) {
            return true;
          }
        }
      }
    }
  }
  // (iii) Chem; Bio; Agri or Maths/Combined Maths
  if (
    s.has('Chemistry') &&
    s.has('Biology') &&
    (s.has('Agricultural Science') || s.has('Mathematics') || s.has('Combined Mathematics'))
  ) {
    return true;
  }
  return false;
}

function checkPhysSciRule(selected, thirdPool) {
  const s = new Set(selected);
  const mathOpt = ['Combined Mathematics', 'Higher Mathematics'];
  const coreOpt = ['Chemistry', 'Physics'];
  for (let i = 0; i < selected.length; i++) {
    for (let j = 0; j < selected.length; j++) {
      if (i === j) continue;
      const k = 3 - i - j;
      if (
        mathOpt.includes(selected[i]) &&
        coreOpt.includes(selected[j]) &&
        thirdPool.includes(selected[k])
      ) {
        return true;
      }
    }
  }
  return false && s.size === 3;
}

function checkCommerceCore(selected) {
  const s = new Set(selected);
  const core = ['Business Studies', 'Economics', 'Accounting'];
  if (hasAll(s, core)) return true;
  const matchedCore = selected.filter((x) => core.includes(x));
  if (matchedCore.length === 2) {
    const third = selected.find((x) => !core.includes(x));
    if (third && COMMERCE_OPT_THIRD_SET.has(third)) return true;
  }
  return false;
}

function evaluateSubjectRule(rule, stream, selectedSubjects) {
  if (!rule) return true;
  const s = new Set(selectedSubjects);

  switch (rule.type) {
    case 'anyThree':
      return selectedSubjects.length === 3;

    case 'streamOnly':
      return rule.allowed.includes(stream);

    case 'allOf':
      return hasAll(s, rule.subjects);

    case 'allOfSome':
      return hasAll(s, rule.required);

    case 'includesAny':
      return rule.subjects.some((sub) => s.has(sub));

    case 'oneOfCombos':
      return rule.combos.some((combo) => hasSameSet(s, combo));

    case 'oneOfTwoFirst':
      return hasAll(s, rule.requiredAll) && rule.requiredAny.some((sub) => s.has(sub));

    case 'twoPlusPool': {
      if (!hasAll(s, rule.required)) return false;
      const rem = selectedSubjects.filter((x) => !rule.required.includes(x));
      return rem.every((x) => rule.pool.includes(x));
    }

    case 'twoPlusPoolCount': {
      if (!hasAll(s, rule.required)) return false;
      const rem = selectedSubjects.filter((x) => !rule.required.includes(x));
      return rem.filter((x) => rule.pool.includes(x)).length >= rule.poolCount;
    }

    case 'onePlusPool': {
      const hasFirst = rule.mustHaveAny.some((x) => s.has(x));
      if (!hasFirst) return false;
      // Pick one matching first subject and confirm the other 2 are in pool (or also in mustHaveAny)
      for (let i = 0; i < selectedSubjects.length; i++) {
        if (!rule.mustHaveAny.includes(selectedSubjects[i])) continue;
        const others = selectedSubjects.filter((_, idx) => idx !== i);
        if (others.every((x) => rule.pool.includes(x) || rule.mustHaveAny.includes(x))) return true;
      }
      return false;
    }

    case 'allFromPoolWithAtLeastOne':
      return (
        selectedSubjects.every((x) => rule.pool.includes(x)) &&
        rule.mustHaveAny.some((x) => s.has(x))
      );

    case 'minCountFromPool':
      return selectedSubjects.filter((x) => rule.pool.includes(x)).length >= rule.count;

    case 'bioAgriCombo':
      return checkBioAgriCombo(s);

    case 'physSciRule':
      return checkPhysSciRule(selectedSubjects, rule.thirdPool);

    case 'ecsRule': {
      // Physics + Combined/Higher Maths + (Chem | C.Maths | H.Maths | ICT)
      const thirdPool = ['Chemistry', 'Combined Mathematics', 'Higher Mathematics', 'Information & Communication Technology'];
      for (let i = 0; i < selectedSubjects.length; i++) {
        if (selectedSubjects[i] !== 'Physics') continue;
        const others = selectedSubjects.filter((_, idx) => idx !== i);
        const [a, b] = others;
        const mathOpt = ['Combined Mathematics', 'Higher Mathematics'];
        if ((mathOpt.includes(a) && thirdPool.includes(b)) || (mathOpt.includes(b) && thirdPool.includes(a))) {
          return true;
        }
      }
      return false;
    }

    case 'commerceCore':
      return checkCommerceCore(selectedSubjects);

    case 'bisRule': {
      const core = ['Business Studies', 'Economics', 'Accounting'];
      if (hasAll(s, core)) return true;
      const opt = ['Information & Communication Technology', 'Combined Mathematics', 'Logic & Scientific Method', 'Business Statistics', 'Physics'];
      const matchedCore = selectedSubjects.filter((x) => core.includes(x));
      if (matchedCore.length === 2) {
        const third = selectedSubjects.find((x) => !core.includes(x));
        return Boolean(third && opt.includes(third));
      }
      return false;
    }

    case 'aisRule':
      return (
        s.has('Accounting') &&
        (s.has('Economics') || s.has('Business Studies')) &&
        (s.has('Business Statistics') || s.has('Information & Communication Technology'))
      );

    case 'artsBasket':
      return stream === 'Arts';

    case 'artsSripalee': {
      if (stream !== 'Arts') return false;
      const langCount = selectedSubjects.filter((x) => ARTS_BASKET_4_SET.has(x)).length;
      const relCount = selectedSubjects.filter((x) => ARTS_BASKET_2_SET.has(x)).length;
      const techCount = selectedSubjects.filter((x) => TECH_GROUP_ARTS.has(x)).length;
      const econAccStatsCount = selectedSubjects.filter((x) => ['Accounting', 'Business Statistics', 'Economics'].includes(x)).length;
      return langCount <= 2 && relCount <= 1 && techCount <= 1 && econAccStatsCount <= 1;
    }

    case 'urbanRule': {
      const listACount = selectedSubjects.filter((x) => URBAN_LIST_A_SET.has(x)).length;
      if (listACount === 3) return true;
      if (listACount >= 1) {
        return selectedSubjects.every((x) => URBAN_LIST_A_SET.has(x) || URBAN_LIST_B_SET.has(x));
      }
      return false;
    }

    case 'facilitiesMgmtRule': {
      if (hasAll(s, ['Chemistry', 'Combined Mathematics', 'Physics'])) return true;
      if (hasAll(s, ['Business Studies', 'Economics', 'Accounting'])) return true;
      const coreB = ['Business Studies', 'Economics', 'Accounting'];
      if (s.has('Accounting') && selectedSubjects.filter((x) => coreB.includes(x)).length === 2) {
        const third = selectedSubjects.find((x) => !coreB.includes(x));
        return Boolean(third && COMMERCE_OPT_THIRD_SET.has(third));
      }
      return false;
    }

    case 'comboOrPhys': {
      // Bio path: Bio + Chem + bioPool
      if (s.has('Biology') && s.has('Chemistry')) {
        const third = selectedSubjects.find((x) => x !== 'Biology' && x !== 'Chemistry');
        if (third && rule.bioPool.includes(third)) return true;
      }
      // Phys path
      return checkPhysSciRule(selectedSubjects, rule.physThirdPool);
    }

    case 'tourismRule':
      if (['Commerce', 'Biological Science', 'Physical Science'].includes(stream)) return true;
      if (stream === 'Arts') {
        return s.has('Economics') || s.has('Geography') || s.has('Business Statistics');
      }
      return false;

    case 'fbmRule': {
      const sciPool = new Set(['Chemistry', 'Biology', 'Physics', 'Combined Mathematics', 'Agricultural Science']);
      if (['Biological Science', 'Physical Science'].includes(stream) && selectedSubjects.every((x) => sciPool.has(x))) {
        return true;
      }
      if (stream === 'Commerce' && hasAll(s, ['Business Studies', 'Economics', 'Accounting'])) {
        return true;
      }
      return false;
    }

    default:
      return true;
  }
}

/**
 * Determine whether a single handbook course matches the student's stream,
 * split-stream variant (if any), and optional 3 selected A/L subjects.
 */
export function isCourseEligibleForStudent(course, stream, selectedSubjects = []) {
  const rule = COURSE_RULES[course.courseCode];
  if (!rule) return false;

  // Handle split-row stream variants from Section 9
  const sv = (course.streamVariant || '').toUpperCase();
  if (sv) {
    if (course.courseCode === '021') {
      if (sv === 'ARTS STREAM' && stream !== 'Arts') return false;
      if (sv === 'COMMERCE STREAM' && stream !== 'Commerce') return false;
    } else if (course.courseCode === '022') {
      if (sv === 'COMMERCE STREAM' && stream !== 'Commerce') return false;
      if (sv === 'ANY SUBJECT COMBINATION' && stream === 'Commerce') return false;
    } else if (course.courseCode === '027') {
      if (sv === 'BIO SCIENCE STREAM' && stream !== 'Biological Science') return false;
      if (sv === 'OTHER STREAM' && stream === 'Biological Science') return false;
    } else if (course.courseCode === '107') {
      if (sv.includes('BIOLOGICAL') && !['Biological Science', 'Physical Science'].includes(stream)) return false;
      if (sv === 'COMMERCE STREAM' && stream !== 'Commerce') return false;
    }
  }

  // Must belong to one of the rule's allowed streams
  if (!rule.streams.includes(stream)) return false;

  // If no 3 subjects specified, return stream-level match
  if (!selectedSubjects || selectedSubjects.length !== 3) return true;

  // Strict 3-subject evaluation
  return evaluateSubjectRule(rule.subjectRule, stream, selectedSubjects);
}

export function getCourseRule(courseCode) {
  return COURSE_RULES[courseCode] || null;
}

/**
 * Match and categorize all active courses for the given student inputs.
 */
export function matchCourses({
  courses,
  district,
  stream,
  selectedSubjects = [],
  zScore,
  borderlineMargin = 0.1,
}) {
  if (!district || !stream) {
    return {
      all: [],
      eligible: [],
      borderline: [],
      nqc: [],
      other: [],
      stats: {
        totalStreamCourses: 0,
        eligibleCount: 0,
        borderlineCount: 0,
        nqcCount: 0,
        borderlineMargin,
        eligibleUniversityCount: 0,
        streamUniversityCount: 0,
        highestCutoff: null,
        highestCourseName: null,
      },
    };
  }

  const hasZScore = typeof zScore === 'number' && Number.isFinite(zScore);

  const streamCourses = [];
  const eligible = [];
  const borderline = [];
  const nqc = [];
  const other = [];

  for (const course of courses) {
    if (!isCourseEligibleForStudent(course, stream, selectedSubjects)) continue;

    const rule = COURSE_RULES[course.courseCode];
    const cutoff = course.cutoffs[district];
    const isNqc = cutoff === 'NQC';

    let status = 'all';
    let margin = null;

    if (!isNqc) {
      if (hasZScore) {
        margin = Number((zScore - cutoff).toFixed(4));
        if (zScore >= cutoff - 1e-9) {
          status = 'eligible';
        } else if (cutoff - zScore <= borderlineMargin + 1e-9) {
          status = 'borderline';
        } else {
          status = 'other';
        }
      }
    } else {
      status = 'nqc';
    }

    const enriched = {
      ...course,
      cutoff,
      isNqc,
      margin,
      status,
      isMultiStream: Boolean(rule?.isMultiStream),
      subjectSummary: rule?.subjectSummary || null,
      gradeNote: rule?.gradeNote || null,
    };

    streamCourses.push(enriched);

    if (isNqc) {
      nqc.push(enriched);
    } else if (hasZScore) {
      if (status === 'eligible') eligible.push(enriched);
      else if (status === 'borderline') borderline.push(enriched);
      else other.push(enriched);
    }
  }

  // Sort eligible highest cutoff first by default
  const highestQualified = eligible.length
    ? eligible.reduce((best, cur) => (cur.cutoff > best.cutoff ? cur : best), eligible[0])
    : null;

  const stats = {
    totalStreamCourses: streamCourses.length,
    eligibleCount: eligible.length,
    borderlineCount: borderline.length,
    nqcCount: nqc.length,
    borderlineMargin,
    eligibleUniversityCount: new Set(eligible.map((c) => c.university)).size,
    streamUniversityCount: new Set(streamCourses.map((c) => c.university)).size,
    highestCutoff: highestQualified ? highestQualified.cutoff : null,
    highestCourseName: highestQualified
      ? `${highestQualified.courseName} — ${highestQualified.university}`
      : null,
  };

  return {
    all: streamCourses,
    eligible,
    borderline,
    nqc,
    other,
    stats,
  };
}
