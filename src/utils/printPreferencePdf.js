import { getCourseRule } from './matcher.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatSigned(val) {
  const sign = val >= 0 ? '+' : '';
  return `${sign}${val.toFixed(4)}`;
}

function getRowStatus(course, district, zScore, borderlineMargin) {
  const cutoff = course.cutoffs?.[district];
  const isNqc = cutoff === 'NQC' || cutoff === undefined;
  const hasZ = typeof zScore === 'number' && Number.isFinite(zScore);

  if (isNqc) {
    return {
      cutoffText: 'NQC',
      statusKey: 'nqc',
      badgeLabel: 'NQC',
      marginText: '—',
    };
  }

  if (!hasZ) {
    return {
      cutoffText: cutoff.toFixed(4),
      statusKey: 'neutral',
      badgeLabel: 'Cutoff Only',
      marginText: '—',
    };
  }

  const margin = Number((zScore - cutoff).toFixed(4));
  if (zScore >= cutoff - 1e-9) {
    return {
      cutoffText: cutoff.toFixed(4),
      statusKey: 'eligible',
      badgeLabel: 'Eligible',
      marginText: formatSigned(margin),
    };
  }

  if (cutoff - zScore <= borderlineMargin + 1e-9) {
    return {
      cutoffText: cutoff.toFixed(4),
      statusKey: 'borderline',
      badgeLabel: 'Borderline',
      marginText: formatSigned(margin),
    };
  }

  return {
    cutoffText: cutoff.toFixed(4),
    statusKey: 'above',
    badgeLabel: 'Above Z',
    marginText: formatSigned(margin),
  };
}

/**
 * Build a complete, XSS-safe, A4 print-ready HTML document for the student's
 * ordered UGC University Preference List.
 */
export function buildPreferencePdfHtml({
  shortlist = [],
  district = 'Colombo',
  stream = '',
  selectedSubjects = [],
  zScore = null,
  borderlineMargin = 0.1,
  metadata = {},
  generatedAt = new Date(),
}) {
  const hasZ = typeof zScore === 'number' && Number.isFinite(zScore);
  const subjectsLabel =
    selectedSubjects && selectedSubjects.length === 3
      ? selectedSubjects.join(' • ')
      : 'All stream courses (no subject filter)';

  const formattedDate = generatedAt.toLocaleDateString('en-LK', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const rows = shortlist.map((course, idx) => {
    const info = getRowStatus(course, district, zScore, borderlineMargin);
    const rule = getCourseRule(course.courseCode);
    const reqTags = [];
    if (course.isAllIsland) {
      reqTags.push('<span class="tag tag-indigo">All-Island (*)</span>');
    }
    if (course.hasAptitudeTest) {
      reqTags.push('<span class="tag tag-purple">Aptitude Test (#)</span>');
    }
    if (course.olRequirements) {
      reqTags.push(`<span class="tag tag-orange">${escapeHtml(course.olRequirements)}</span>`);
    }
    if (rule?.gradeNote) {
      reqTags.push(`<span class="tag tag-rose">${escapeHtml(rule.gradeNote)}</span>`);
    }

    const metaParts = [];
    if (course.duration) metaParts.push(escapeHtml(course.duration));
    if (course.medium) metaParts.push(escapeHtml(course.medium));

    return { info, course, idx, reqTags, metaParts };
  });

  const eligibleCount = rows.filter((r) => r.info.statusKey === 'eligible').length;
  const borderlineCount = rows.filter((r) => r.info.statusKey === 'borderline').length;
  const specialReqCount = rows.filter(
    (r) => r.course.hasAptitudeTest || r.course.olRequirements,
  ).length;

  const badgeClass = {
    eligible: 'status-eligible',
    borderline: 'status-borderline',
    above: 'status-above',
    nqc: 'status-nqc',
    neutral: 'status-neutral',
  };

  const docTitle = `UGC_Preference_List_${district}_${stream || 'Courses'}`
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/_+/g, '_');

  const tableRowsHtml = rows
    .map(
      ({ info, course, idx, reqTags, metaParts }) => `
        <tr>
          <td class="col-pref">
            <span class="pref-num">${String(idx + 1).padStart(2, '0')}</span>
          </td>
          <td class="col-code">
            <span class="uni-code">${escapeHtml(course.uniCode)}</span>
          </td>
          <td class="col-course">
            <div class="course-name">${escapeHtml(course.courseName)}</div>
            <div class="uni-name">${escapeHtml(course.university)}</div>
            ${metaParts.length ? `<div class="course-meta">${metaParts.join(' &bull; ')}</div>` : ''}
          </td>
          <td class="col-cutoff mono">${escapeHtml(info.cutoffText)}</td>
          <td class="col-status">
            <span class="status-pill ${badgeClass[info.statusKey]}">${escapeHtml(info.badgeLabel)}</span>
            ${hasZ && info.statusKey !== 'nqc' ? `<div class="margin mono">${escapeHtml(info.marginText)}</div>` : ''}
          </td>
          <td class="col-req">
            ${reqTags.length ? reqTags.join(' ') : '<span class="muted">Standard A/L entry</span>'}
          </td>
        </tr>`,
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(docTitle)}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm;
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
      color: #1c1917;
      background: #ffffff;
      font-size: 10pt;
      line-height: 1.4;
    }

    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-variant-numeric: tabular-nums;
    }

    /* Header */
    .doc-header {
      background: #7f1d1d;
      color: #ffffff;
      border-radius: 10px;
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }

    .doc-title {
      margin: 0;
      font-size: 16pt;
      font-weight: 800;
      letter-spacing: -0.02em;
    }

    .doc-subtitle {
      margin: 4px 0 0;
      font-size: 8.5pt;
      color: #fecaca;
    }

    .doc-meta {
      text-align: right;
      font-size: 8.5pt;
      color: #fee2e2;
      white-space: nowrap;
    }

    .doc-meta strong {
      display: block;
      font-size: 10pt;
      color: #ffffff;
      margin-bottom: 2px;
    }

    /* Student Profile Grid */
    .profile-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-top: 12px;
    }

    .profile-card {
      border: 1px solid #e7e5e4;
      background: #fafaf9;
      border-radius: 8px;
      padding: 8px 10px;
    }

    .profile-card.subjects {
      grid-column: span 2;
    }

    .profile-grid-3 {
      display: grid;
      grid-template-columns: 1fr 1.1fr 2fr 0.9fr;
      gap: 8px;
      margin-top: 12px;
    }

    .label {
      font-size: 7pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #78716c;
      margin: 0 0 2px;
    }

    .value {
      font-size: 9.5pt;
      font-weight: 700;
      color: #1c1917;
      margin: 0;
      word-break: break-word;
    }

    .value.zscore {
      color: #7f1d1d;
      font-size: 11pt;
    }

    /* KPI Strip */
    .kpi-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-top: 8px;
    }

    .kpi-pill {
      border-radius: 8px;
      padding: 7px 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 8.5pt;
      font-weight: 600;
      border: 1px solid #e7e5e4;
      background: #ffffff;
    }

    .kpi-pill .num {
      font-size: 11pt;
      font-weight: 800;
    }

    .kpi-eligible { background: #ecfdf5; border-color: #a7f3d0; color: #065f46; }
    .kpi-borderline { background: #fffbeb; border-color: #fde68a; color: #92400e; }
    .kpi-special { background: #f5f3ff; border-color: #ddd6fe; color: #5b21b6; }

    /* Table */
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 14px;
      font-size: 8.5pt;
    }

    thead {
      display: table-header-group;
    }

    th {
      background: #f5f5f4;
      color: #44403c;
      font-size: 7.2pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      text-align: left;
      padding: 8px 8px;
      border-top: 1.5px solid #d6d3d1;
      border-bottom: 1.5px solid #d6d3d1;
    }

    th.right { text-align: right; }
    th.center { text-align: center; }

    tbody tr {
      break-inside: avoid;
      page-break-inside: avoid;
      border-bottom: 1px solid #e7e5e4;
    }

    tbody tr:nth-child(even) {
      background: #fafaf9;
    }

    td {
      padding: 8px 8px;
      vertical-align: top;
    }

    .col-pref { width: 42px; text-align: center; }
    .col-code { width: 62px; text-align: center; }
    .col-course { width: 34%; }
    .col-cutoff { width: 74px; text-align: right; font-weight: 700; white-space: nowrap; }
    .col-status { width: 84px; text-align: center; white-space: nowrap; }
    .col-req { width: auto; }

    .pref-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      background: #7f1d1d;
      color: #ffffff;
      font-size: 8pt;
      font-weight: 800;
    }

    .uni-code {
      display: inline-block;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 8pt;
      font-weight: 700;
      background: #f5f5f4;
      border: 1px solid #d6d3d1;
      color: #1c1917;
      border-radius: 5px;
      padding: 2px 6px;
    }

    .course-name {
      font-weight: 700;
      color: #1c1917;
      line-height: 1.25;
    }

    .uni-name {
      font-size: 7.8pt;
      color: #57534e;
      margin-top: 2px;
    }

    .course-meta {
      font-size: 7.2pt;
      color: #78716c;
      margin-top: 2px;
    }

    .status-pill {
      display: inline-block;
      font-size: 7pt;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 999px;
      border: 1px solid transparent;
    }

    .status-eligible { background: #ecfdf5; color: #065f46; border-color: #a7f3d0; }
    .status-borderline { background: #fffbeb; color: #92400e; border-color: #fde68a; }
    .status-above { background: #f5f5f4; color: #57534e; border-color: #d6d3d1; }
    .status-nqc { background: #f5f5f4; color: #78716c; border-color: #e7e5e4; }
    .status-neutral { background: #eff6ff; color: #1e40af; border-color: #bfdbfe; }

    .margin {
      font-size: 7.2pt;
      font-weight: 700;
      color: #57534e;
      margin-top: 2px;
    }

    .tag {
      display: inline-block;
      font-size: 6.8pt;
      font-weight: 600;
      border-radius: 4px;
      padding: 1.5px 5px;
      margin: 0 3px 3px 0;
      line-height: 1.3;
    }

    .tag-indigo { background: #eef2ff; color: #3730a3; border: 1px solid #c7d2fe; }
    .tag-purple { background: #faf5ff; color: #6b21a8; border: 1px solid #e9d5ff; }
    .tag-orange { background: #fff7ed; color: #9a3412; border: 1px solid #fed7aa; }
    .tag-rose { background: #fff1f2; color: #9f1239; border: 1px solid #fecdd3; }

    .muted {
      font-size: 7.5pt;
      color: #a8a29e;
      font-style: italic;
    }

    /* Footer */
    .doc-footer {
      margin-top: 16px;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid #fde68a;
      background: #fffbeb;
      font-size: 7.5pt;
      color: #78350f;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .legend {
      margin-bottom: 5px;
      color: #44403c;
    }

    .disclaimer {
      margin: 0;
      line-height: 1.4;
    }
  </style>
</head>
<body>
  <header class="doc-header">
    <div>
      <h1 class="doc-title">Sri Lanka State University &mdash; UGC Preference List</h1>
      <p class="doc-subtitle">
        UGC Student Handbook (Academic Year 2025/2026) &bull; Cut-offs: ${escapeHtml(metadata.cutoffYear || '2024/2025 (G.C.E. A/L Examination 2024, after re-scrutiny)')}
      </p>
    </div>
    <div class="doc-meta">
      <strong>${shortlist.length} ${shortlist.length === 1 ? 'Course' : 'Courses'} Listed</strong>
      Generated: ${escapeHtml(formattedDate)}
    </div>
  </header>

  <section class="profile-grid-3">
    <div class="profile-card">
      <p class="label">District</p>
      <p class="value">${escapeHtml(district)}</p>
    </div>
    <div class="profile-card">
      <p class="label">Subject Stream</p>
      <p class="value">${escapeHtml(stream || 'Not specified')}</p>
    </div>
    <div class="profile-card">
      <p class="label">A/L Subjects</p>
      <p class="value">${escapeHtml(subjectsLabel)}</p>
    </div>
    <div class="profile-card">
      <p class="label">Your Z-Score</p>
      <p class="value mono zscore">${hasZ ? zScore.toFixed(4) : '—'}</p>
    </div>
  </section>

  <section class="kpi-strip">
    <div class="kpi-pill">
      <span>Total Saved</span>
      <span class="num mono">${shortlist.length}</span>
    </div>
    <div class="kpi-pill kpi-eligible">
      <span>Eligible</span>
      <span class="num mono">${hasZ ? eligibleCount : '—'}</span>
    </div>
    <div class="kpi-pill kpi-borderline">
      <span>Borderline (+${borderlineMargin.toFixed(2)})</span>
      <span class="num mono">${hasZ ? borderlineCount : '—'}</span>
    </div>
    <div class="kpi-pill kpi-special">
      <span>Aptitude / O/L Req</span>
      <span class="num mono">${specialReqCount}</span>
    </div>
  </section>

  <table>
    <thead>
      <tr>
        <th class="center">Pref #</th>
        <th class="center">Uni-Code</th>
        <th>Course of Study &amp; University</th>
        <th class="right">Cutoff<br/>(2024/25)</th>
        <th class="center">Status /<br/>Margin</th>
        <th>Requirements &amp; Notes</th>
      </tr>
    </thead>
    <tbody>
      ${tableRowsHtml}
    </tbody>
  </table>

  <footer class="doc-footer">
    <div class="legend">
      <strong>Legend:</strong>
      <strong>*</strong> 100% All-Island Merit &nbsp;&bull;&nbsp;
      <strong>#</strong> Practical / Aptitude Test Required &nbsp;&bull;&nbsp;
      <strong>NQC</strong> No Qualified Candidates in selected district &nbsp;&bull;&nbsp;
      <strong>O/L Req</strong> Certified O/L certificate copy required with UGC application
    </div>
    <p class="disclaimer">
      <strong>Guidance Only:</strong> ${escapeHtml(
        metadata.disclaimer ||
          'Cut-off Z-scores shown are from the previous academic year (2024/2025) and are provided only as guidance. Cut-off marks may vary between years.',
      )} Always verify final eligibility and Uni-Codes on the official UGC Sri Lanka application portal.
    </p>
  </footer>
</body>
</html>`;
}

/**
 * Open the browser print / Save-as-PDF dialog with a clean, isolated A4 document.
 */
export function printPreferencePdf(params) {
  const html = buildPreferencePdfHtml(params);
  const originalTitle = document.title;
  const pdfTitle = `UGC_Preference_List_${params.district || 'List'}_${params.stream || ''}`
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/_$/, '');

  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    document.title = originalTitle;
    if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
  };

  iframe.onload = () => {
    try {
      const win = iframe.contentWindow;
      if (!win) {
        cleanup();
        return;
      }
      document.title = pdfTitle;
      win.addEventListener('afterprint', cleanup, { once: true });
      win.focus();
      win.print();
      // Fallback cleanup in case afterprint doesn't fire on some mobile browsers
      setTimeout(cleanup, 60000);
    } catch {
      cleanup();
    }
  };

  document.body.appendChild(iframe);
  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (doc) {
    doc.open();
    doc.write(html);
    doc.close();
  } else {
    cleanup();
  }
}
