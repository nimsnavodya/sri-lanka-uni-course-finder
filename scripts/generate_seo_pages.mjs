import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STREAMS, STREAM_PRESETS } from '../src/data/subjects.js';
import { getCourseRule, isCourseEligibleForStudent } from '../src/utils/matcher.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');

// Change this single constant when connecting a custom domain.
const SITE_URL = 'https://campuspotha.live';
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const ADSENSE_CLIENT = 'ca-pub-1329357852357769';
const LAST_MOD = '2026-12-30';

const handbookData = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/handbookData.json'), 'utf-8'),
);
const { courses, districts, suspendedCourses = [], metadata } = handbookData;

const UNI_META = {
  'UNIVERSITY OF COLOMBO': {
    slug: 'university-of-colombo',
    displayName: 'University of Colombo',
    shortName: 'Colombo',
  },
  'UNIVERSITY OF PERADENIYA': {
    slug: 'university-of-peradeniya',
    displayName: 'University of Peradeniya',
    shortName: 'Peradeniya',
  },
  'UNIVERSITY OF SRI JAYEWARDENEPURA': {
    slug: 'university-of-sri-jayewardenepura',
    displayName: 'University of Sri Jayewardenepura',
    shortName: 'Sri Jayewardenepura',
  },
  'UNIVERSITY OF KELANIYA': {
    slug: 'university-of-kelaniya',
    displayName: 'University of Kelaniya',
    shortName: 'Kelaniya',
  },
  'UNIVERSITY OF MORATUWA': {
    slug: 'university-of-moratuwa',
    displayName: 'University of Moratuwa',
    shortName: 'Moratuwa',
  },
  'UNIVERSITY OF JAFFNA': {
    slug: 'university-of-jaffna',
    displayName: 'University of Jaffna',
    shortName: 'Jaffna',
  },
  'UNIVERSITY OF RUHUNA': {
    slug: 'university-of-ruhuna',
    displayName: 'University of Ruhuna',
    shortName: 'Ruhuna',
  },
  'EASTERN UNIVERSITY, SRI LANKA': {
    slug: 'eastern-university',
    displayName: 'Eastern University, Sri Lanka',
    shortName: 'Eastern University',
  },
  'SOUTH EASTERN UNIVERSITY OF SRI LANKA': {
    slug: 'south-eastern-university',
    displayName: 'South Eastern University of Sri Lanka',
    shortName: 'South Eastern University',
  },
  'RAJARATA UNIVERSITY OF SRI LANKA': {
    slug: 'rajarata-university',
    displayName: 'Rajarata University of Sri Lanka',
    shortName: 'Rajarata University',
  },
  'SABARAGAMUWA UNIVERSITY OF SRI LANKA': {
    slug: 'sabaragamuwa-university',
    displayName: 'Sabaragamuwa University of Sri Lanka',
    shortName: 'Sabaragamuwa University',
  },
  'WAYAMBA UNIVERSITY OF SRI LANKA': {
    slug: 'wayamba-university',
    displayName: 'Wayamba University of Sri Lanka',
    shortName: 'Wayamba University',
  },
  'UVA WELLASSA UNIVERSITY OF SRI LANKA': {
    slug: 'uva-wellassa-university',
    displayName: 'Uva Wellassa University of Sri Lanka',
    shortName: 'Uva Wellassa University',
  },
  'UNIVERSITY OF THE VISUAL & PERFORMING ARTS': {
    slug: 'visual-and-performing-arts',
    displayName: 'University of the Visual & Performing Arts',
    shortName: 'Visual & Performing Arts',
  },
  'GAMPAHA WICKRAMARACHCHI UNIVERSITY OF INDIGENOUS MEDICINE, SRI LANKA': {
    slug: 'gampaha-wickramarachchi-university',
    displayName: 'Gampaha Wickramarachchi University of Indigenous Medicine',
    shortName: 'Gampaha Wickramarachchi',
  },
  'UNIVERSITY OF VAVUNIYA, SRI LANKA': {
    slug: 'university-of-vavuniya',
    displayName: 'University of Vavuniya, Sri Lanka',
    shortName: 'Vavuniya',
  },
  'UNIVERSITY OF COLOMBO SCHOOL OF COMPUTING': {
    slug: 'ucsc',
    displayName: 'University of Colombo School of Computing (UCSC)',
    shortName: 'UCSC',
  },
  'SWAMY VIPULANANDA INSTITUTE OF AESTHETIC STUDIES, EASTERN UNIVERSITY, SRI LANKA': {
    slug: 'svias-eastern-university',
    displayName: 'Swamy Vipulananda Institute of Aesthetic Studies (SVIAS)',
    shortName: 'SVIAS (Eastern)',
  },
  'SRIPALEE CAMPUS, UNIVERSITY OF COLOMBO': {
    slug: 'sripalee-campus',
    displayName: 'Sripalee Campus, University of Colombo',
    shortName: 'Sripalee Campus',
  },
  'TRINCOMALEE CAMPUS, EASTERN UNIVERSITY, SRI LANKA': {
    slug: 'trincomalee-campus',
    displayName: 'Trincomalee Campus, Eastern University',
    shortName: 'Trincomalee Campus',
  },
};

const STREAM_META = {
  'Physical Science': {
    slug: 'physical-science',
    shortLabel: 'Maths / Physical Science',
    guide: [
      'Students in the Physical Science stream typically offer Combined Mathematics and Physics together with either Chemistry or Information & Communication Technology (ICT). Exact subject selection matters heavily when applying for Sri Lankan state university admissions.',
      'Combined Maths + Physics + Chemistry unlocks core Engineering, Quantity Surveying, Architecture, Physical Science, Computer Science, Software Engineering, and Applied Science programmes. Students offering Combined Maths + Physics + ICT qualify for Physical Science–ICT, Computer Science, Artificial Intelligence, Data Science, IT, and selected Applied Science degrees, while core Engineering and traditional Physical Science courses require Chemistry.',
      'Always verify whether a course requires a practical or aptitude test (#), an All-Island Merit ranking (*), or minimum G.C.E. (O/L) English/Mathematics grades before finalizing your UGC Uni-Code order.',
    ],
  },
  'Biological Science': {
    slug: 'biological-science',
    shortLabel: 'Biological Science',
    guide: [
      'Biological Science stream applicants commonly sit for Biology and Chemistry alongside either Physics or Agricultural Science. Because clinical and allied health degrees strictly require Physics, checking your exact three-subject combination prevents wasted preferences.',
      'Biology + Chemistry + Physics opens Medicine, Dental Surgery, Veterinary Science, Pharmacy, Physiotherapy, Nursing, Medical Laboratory Sciences, Indigenous Medicine, and Biological Science degrees. Biology + Chemistry + Agriculture remains eligible for Biological Science, Agriculture, Food Science, Animal Science, and several multi-stream technology and management programmes.',
      'Use the district comparison view inside the interactive Course Finder to check how 2024/2025 cut-off Z-scores varied across all 25 districts — and include a few +0.05 to +0.10 margin courses at the top of your preference list.',
    ],
  },
  Commerce: {
    slug: 'commerce',
    shortLabel: 'Commerce',
    guide: [
      'The Commerce stream covers Accounting, Business Studies, and Economics (plus approved optional third subjects such as Business Statistics, ICT, Geography, or Political Science under UGC rules).',
      'Core Commerce degrees include Management, Accountancy, Finance, Marketing, Entrepreneurship, Business Economics, Human Resource Management, Tourism & Hospitality, and Management & Information Technology (MIT). Commerce students are also eligible for several multi-stream programmes including Law, IT, and Quantity Surveying (where mathematics/subject rules permit).',
      'Note that Management Studies (TV) and MIT have split-stream rows in Section 9 of the UGC Student Handbook — our tables reflect the Commerce-specific cut-offs accurately.',
    ],
  },
  Arts: {
    slug: 'arts',
    shortLabel: 'Arts',
    guide: [
      'The Arts stream offers the widest subject choice in Sri Lanka, organized into four official UGC baskets: Basket 01 (Social Sciences & Applied Social Studies), Basket 02 (Religions & Civilizations), Basket 03 (Aesthetic Studies), and Basket 04 (National, Classical & Foreign Languages).',
      'General Arts rules require at least one Basket 01 subject unless qualifying under an official language exemption (for example, 3 National Languages, National + Classical Language, or 2 Languages + Religion/Aesthetic). Maximum limits apply to classical languages (max 2), foreign languages (max 2), religion/aesthetic baskets (max 2), and technological subjects (max 1).',
      'Specialized degrees such as Law, Visual & Performing Arts, Music, Dance, Drama & Theatre, Mass Media, Islamic Studies, and Arabic often require specific subject prerequisites or aptitude tests (#). Use our custom 3-subject picker in the Course Finder to validate your exact combination.',
    ],
  },
  'Engineering Technology': {
    slug: 'engineering-technology',
    shortLabel: 'Engineering Technology (ET)',
    guide: [
      'Students in the Engineering Technology stream study Engineering Technology (ET), Science for Technology (SFT), and a third approved subject such as Information & Communication Technology (ICT).',
      'ET graduates can apply for Bachelor of Engineering Technology Honours (BET) degrees across multiple Sri Lankan state universities, ICT (Technology Stream) programmes, and selected multi-stream courses. Because several technology degrees share similar names across streams, always confirm the exact Uni-Code in Section 5 of the UGC Student Handbook.',
      'Previous-year (2024/2025) cut-offs vary noticeably between districts due to the district merit quota — compare both your home district cutoff and All-Island Merit (*) programmes when planning your preference order.',
    ],
  },
  'Biosystems Technology': {
    slug: 'biosystems-technology',
    shortLabel: 'Biosystems Technology (BST)',
    guide: [
      'Biosystems Technology stream applicants study Biosystems Technology (BST), Science for Technology (SFT), and a third approved subject (commonly ICT or Agricultural Science).',
      'Eligible degrees focus on Bachelor of Biosystems Technology Honours (BBST) specialisations — including Agriculture, Food Technology, Biotechnology, Environmental Technology, and Aquatic Resources — as well as Technology-stream ICT programmes and selected multi-stream degrees.',
      'Remember that some programmes marked (#) require practical or aptitude tests, and cut-off Z-scores reflect the 2024/2025 intake (after re-scrutiny) purely as historical guidance for future applicants.',
    ],
  },
};

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function fmtCutoff(val) {
  if (val === 'NQC' || val === null || val === undefined) return 'NQC';
  return Number(val).toFixed(4);
}

function getNumericRange(courseList) {
  let min = Infinity;
  let max = -Infinity;
  for (const c of courseList) {
    for (const d of districts) {
      const v = c.cutoffs[d];
      if (typeof v === 'number' && Number.isFinite(v)) {
        if (v < min) min = v;
        if (v > max) max = v;
      }
    }
  }
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null;
  return { min, max };
}

function getCourseRangeText(course) {
  let min = Infinity;
  let max = -Infinity;
  for (const d of districts) {
    const v = course.cutoffs[d];
    if (typeof v === 'number' && Number.isFinite(v)) {
      if (v < min) min = v;
      if (v > max) max = v;
    }
  }
  if (!Number.isFinite(min)) return 'NQC';
  if (Math.abs(max - min) < 0.0001) return min.toFixed(4);
  return `${min.toFixed(4)} – ${max.toFixed(4)}`;
}

function getStreamsForCourse(course) {
  const matched = [];
  for (const s of STREAMS) {
    if (isCourseEligibleForStudent(course, s.id, [])) {
      matched.push(s.id);
    }
  }
  return matched;
}

function getFlagsHtml(course) {
  const out = [];
  if (course.isAllIsland) out.push('<span class="pill-flag" title="100% All-Island Merit">*</span>');
  if (course.hasAptitudeTest) out.push('<span class="pill-flag" title="Aptitude / Practical Test">#</span>');
  if (course.olRequirements) out.push('<span class="pill-flag" title="O/L Requirement">O/L</span>');
  return out.length ? out.join(' ') : '<span class="sub-note">&mdash;</span>';
}

function writePage(relPath, html) {
  const fullPath = path.join(PUBLIC_DIR, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, html, 'utf-8');
}

function renderLayout({ title, description, canonicalPath, breadcrumbs, bodyHtml, wide = false, jsonLd = null }) {
  const canonical = `${SITE_URL}${canonicalPath}`;
  const breadcrumbItems = breadcrumbs
    .map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      item: `${SITE_URL}${b.path}`,
    }));

  const schemaGraph = [
    {
      '@type': 'CollectionPage',
      name: title,
      description,
      url: canonical,
      inLanguage: 'en-LK',
      isPartOf: {
        '@type': 'WebSite',
        name: 'Sri Lanka Uni Course Finder',
        url: `${SITE_URL}/`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];
  if (jsonLd) schemaGraph.push(jsonLd);

  const bcHtml = breadcrumbs
    .map((b, idx) =>
      idx === breadcrumbs.length - 1
        ? `<span>${esc(b.name)}</span>`
        : `<a href="${esc(b.path)}">${esc(b.name)}</a><span aria-hidden="true">/</span>`,
    )
    .join('');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${esc(canonical)}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/icon-512.png" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="CampusPotha — Sri Lanka Uni Course Finder" />
    <meta property="og:locale" content="en_LK" />
    <meta property="og:url" content="${esc(canonical)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="CampusPotha — Sri Lanka State University Course Finder" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <link rel="stylesheet" href="/legal.css" />
    <meta name="google-adsense-account" content="${ADSENSE_CLIENT}" />
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>
    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schemaGraph }).replaceAll('<', '\\u003c')}</script>
  </head>
  <body>
    <header class="site-header">
      <div class="header-inner"${wide ? ' style="max-width:68rem;"' : ''}>
        <a class="brand" href="/">
          <span class="brand-badge" aria-hidden="true">&#127891;</span>
          <span>Sri Lanka Uni Course Finder</span>
        </a>
        <div class="header-actions">
          <nav class="header-nav" aria-label="Primary navigation">
            <a href="/universities/">Universities</a>
            <a href="/streams/">A/L Streams</a>
            <a href="/districts/">Districts</a>
            <a href="/courses/">Courses</a>
          </nav>
          <a class="back-link" href="/#finder">Open Finder &rarr;</a>
        </div>
      </div>
    </header>

    <main${wide ? ' class="wide"' : ''}>
      <nav class="breadcrumb" aria-label="Breadcrumb">${bcHtml}</nav>
      <article class="card${wide ? ' card-wide' : ''}">
        ${bodyHtml}
      </article>
    </main>

    <footer class="site-footer">
      <p>
        Source: UGC Sri Lanka Student Handbook (Academic Year 2025/2026) &bull; Cut-offs: ${esc(metadata.cutoffYear)} &bull;
        Independent guidance tool &mdash; not affiliated with UGC Sri Lanka.
      </p>
      <nav class="footer-nav" aria-label="Site information">
        <a href="/">Home</a>
        <a href="/universities/">Universities</a>
        <a href="/streams/">A/L Streams</a>
        <a href="/districts/">Districts</a>
        <a href="/courses/">Courses</a>
        <a href="/about/">About &amp; Guide</a>
        <a href="/privacy/">Privacy Policy</a>
        <a href="/terms/">Terms &amp; Disclaimer</a>
        <a href="/contact/">Contact</a>
      </nav>
    </footer>
  </body>
</html>
`;
}

function main() {
  const uniqueUnis = [...new Set(courses.map((c) => c.university))];
  for (const u of uniqueUnis) {
    if (!UNI_META[u]) {
      throw new Error(`Missing UNI_META slug mapping for university: ${u}`);
    }
  }

  // Enrich courses once with accepted streams
  const enrichedCourses = courses.map((c) => ({
    ...c,
    acceptedStreams: getStreamsForCourse(c),
    rule: getCourseRule(c.courseCode),
  }));

  const sitemapUrls = [
    { loc: '/', changefreq: 'monthly', priority: '1.0' },
    { loc: '/about/', changefreq: 'monthly', priority: '0.8' },
    { loc: '/universities/', changefreq: 'monthly', priority: '0.9' },
    { loc: '/streams/', changefreq: 'monthly', priority: '0.9' },
    { loc: '/districts/', changefreq: 'monthly', priority: '0.9' },
    { loc: '/courses/', changefreq: 'monthly', priority: '0.9' },
  ];

  // 1. University summaries & individual pages
  const uniSummaries = uniqueUnis
    .map((uniKey) => {
      const meta = UNI_META[uniKey];
      const list = enrichedCourses
        .filter((c) => c.university === uniKey)
        .sort((a, b) => {
          const ca = typeof a.cutoffs.Colombo === 'number' ? a.cutoffs.Colombo : -999;
          const cb = typeof b.cutoffs.Colombo === 'number' ? b.cutoffs.Colombo : -999;
          if (cb !== ca) return cb - ca;
          return a.courseName.localeCompare(b.courseName);
        });
      const acceptedStreams = [...new Set(list.flatMap((c) => c.acceptedStreams))];
      const range = getNumericRange(list);
      const allIslandCount = list.filter((c) => c.isAllIsland).length;
      const aptitudeCount = list.filter((c) => c.hasAptitudeTest).length;
      const olCount = list.filter((c) => c.olRequirements).length;
      return { uniKey, ...meta, list, acceptedStreams, range, allIslandCount, aptitudeCount, olCount };
    })
    .sort((a, b) => b.list.length - a.list.length || a.displayName.localeCompare(b.displayName));

  // /universities/ directory
  const uniDirCards = uniSummaries
    .map((u) => {
      const rangeStr = u.range ? `${u.range.min.toFixed(4)} – ${u.range.max.toFixed(4)}` : 'NQC';
      return `<a class="dir-card" href="/universities/${u.slug}/">
        <span class="dir-card-title">${esc(u.displayName)}</span>
        <span class="dir-card-meta">${u.list.length} ${u.list.length === 1 ? 'course' : 'courses'} &bull; ${u.acceptedStreams.length} ${u.acceptedStreams.length === 1 ? 'stream' : 'streams'} &bull; Z-score range: ${esc(rangeStr)}</span>
      </a>`;
    })
    .join('\n');

  writePage(
    'universities/index.html',
    renderLayout({
      title: 'Sri Lankan State Universities & Institutes | UGC 2025/2026 Cut-Offs',
      description: `Browse all ${uniSummaries.length} Sri Lankan state universities and institutes with ${courses.length} active degree courses, Uni-Codes, and 2024/2025 cut-off Z-scores.`,
      canonicalPath: '/universities/',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Universities', path: '/universities/' },
      ],
      wide: true,
      bodyHtml: `
        <h1>Sri Lankan State Universities &amp; Institutes</h1>
        <p class="updated">UGC Student Handbook 2025/2026 &bull; Cut-off Z-scores: ${esc(metadata.cutoffYear)}</p>
        <p>
          Explore all <strong>${uniSummaries.length} state universities, campuses, and institutes</strong> covered in
          Section 9 of the official UGC Student Handbook. Select any university below to inspect its complete list of
          active degree programmes, Uni-Codes, accepted A/L streams, and historical 2024/2025 Z-score ranges.
        </p>
        <div class="dir-grid">${uniDirCards}</div>
        <div class="cta-row">
          <a class="cta-btn" href="/#finder">Check Your Z-Score in Course Finder &rarr;</a>
          <a class="pill" href="/streams/">Browse by A/L Stream</a>
        </div>
      `,
    }),
  );

  // 20 /universities/<slug>/ pages
  for (const u of uniSummaries) {
    const sampleNames = u.list
      .slice(0, 3)
      .map((c) => c.courseName)
      .join(', ');
    const mediums = [...new Set(u.list.map((c) => c.medium).filter(Boolean))];
    const colomboMax = u.list.reduce(
      (best, c) => (typeof c.cutoffs.Colombo === 'number' && c.cutoffs.Colombo > best ? c.cutoffs.Colombo : best),
      -Infinity,
    );
    const highestStat = Number.isFinite(colomboMax) ? colomboMax.toFixed(4) : 'NQC';

    const streamLinks = u.acceptedStreams
      .filter((s) => STREAM_META[s])
      .map((s) => `<a class="pill" href="/streams/${STREAM_META[s].slug}/">${esc(s)}</a>`)
      .join('');

    const rowsHtml = u.list
      .map((c) => {
        const streamText = c.acceptedStreams.length ? c.acceptedStreams.join(', ') : 'Refer Handbook';
        const dur = c.duration || '—';
        return `<tr>
          <td class="mono">${esc(c.uniCode)}</td>
          <td><strong>${esc(c.courseName)}</strong></td>
          <td>${esc(streamText)}</td>
          <td class="mono">${esc(dur)}</td>
          <td class="mono num">${esc(fmtCutoff(c.cutoffs.Colombo))}</td>
          <td class="mono num">${esc(getCourseRangeText(c))}</td>
          <td>${getFlagsHtml(c)}</td>
        </tr>`;
      })
      .join('\n');

    const overviewP2 = [
      `This page summarizes ${u.list.length} active degree ${u.list.length === 1 ? 'programme' : 'programmes'}`,
      u.acceptedStreams.length ? `accepting students from ${u.acceptedStreams.join(', ')}.` : '.',
      u.aptitudeCount ? `${u.aptitudeCount} ${u.aptitudeCount === 1 ? 'course requires' : 'courses require'} a practical or aptitude test (#).` : '',
      u.allIslandCount ? `${u.allIslandCount} ${u.allIslandCount === 1 ? 'programme uses' : 'programmes use'} 100% All-Island Merit (*).` : '',
      u.olCount ? `${u.olCount} ${u.olCount === 1 ? 'programme has' : 'programmes have'} additional G.C.E. (O/L) requirements.` : '',
    ]
      .filter(Boolean)
      .join(' ');

    const canonicalPath = `/universities/${u.slug}/`;
    sitemapUrls.push({ loc: canonicalPath, changefreq: 'monthly', priority: '0.7' });

    const uniSuspended =
      u.slug === 'gampaha-wickramarachchi-university' && suspendedCourses.length > 0
        ? `<h2>Temporarily Suspended Programmes (2025/2026)</h2>
           <p class="sub-note">The following ${suspendedCourses.length} programmes appeared in the previous cut-off table but are temporarily suspended for Academic Year 2025/2026 in the official UGC Student Handbook:</p>
           <ul>${suspendedCourses.map((sc) => `<li><strong>${esc(sc.courseName)}</strong> &mdash; ${esc(sc.reason)}</li>`).join('')}</ul>`
        : '';

    writePage(
      `universities/${u.slug}/index.html`,
      renderLayout({
        title: `${u.displayName} Courses & 2024/2025 Cut-Off Z-Scores | UGC 2025/2026`,
        description: `View all ${u.list.length} active degree ${u.list.length === 1 ? 'course' : 'courses'} at ${u.displayName} with UGC Uni-Codes, accepted A/L streams, durations, and 2024/2025 cut-off Z-score ranges.`,
        canonicalPath,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Universities', path: '/universities/' },
          { name: u.shortName, path: canonicalPath },
        ],
        wide: true,
        bodyHtml: `
          <h1>${esc(u.displayName)}</h1>
          <p class="updated">UGC 2025/2026 Student Handbook &bull; 2024/2025 Cut-Off Z-Scores (after re-scrutiny)</p>

          <div class="stat-grid">
            <div class="stat"><span class="stat-num">${u.list.length}</span><span class="stat-label">Active Courses</span></div>
            <div class="stat"><span class="stat-num">${u.acceptedStreams.length}</span><span class="stat-label">A/L Streams</span></div>
            <div class="stat"><span class="stat-num">${u.allIslandCount} / ${u.aptitudeCount}</span><span class="stat-label">All-Island * / Apt. #</span></div>
            <div class="stat"><span class="stat-num">${esc(highestStat)}</span><span class="stat-label">Highest Colombo Cut-Off</span></div>
          </div>

          <p>
            <strong>${esc(u.displayName)}</strong> offers undergraduate programmes including ${esc(sampleNames)}${u.list.length > 3 ? ', and more' : ''}.
            ${mediums.length ? `Medium of instruction reported in the handbook includes ${esc(mediums.slice(0, 4).join(', '))}.` : ''}
            ${esc(overviewP2)}
          </p>

          ${streamLinks ? `<div class="pill-row" aria-label="Accepted A/L streams">${streamLinks}</div>` : ''}

          <h2>Courses &amp; 2024/2025 Cut-Off Z-Scores</h2>
          <p class="sub-note">
            Showing Colombo district cut-off alongside the numeric min&ndash;max range across all 25 districts.
            For your own district and exact 3-subject eligibility, use the interactive Course Finder below.
          </p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th class="mono">Uni-Code</th>
                  <th>Course of Study</th>
                  <th>Eligible Streams</th>
                  <th class="mono">Duration</th>
                  <th class="mono num">Colombo</th>
                  <th class="mono num">25-District Range</th>
                  <th>Flags</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>

          <div class="callout">
            <strong>Guidance Only:</strong> Cut-off Z-scores shown are from Academic Year 2024/2025 (after re-scrutiny)
            and change each year. Always verify final Uni-Codes, O/L rules, and aptitude test dates on
            <a href="https://www.ugc.ac.lk/" target="_blank" rel="noopener noreferrer">ugc.ac.lk</a>.
          </div>

          ${uniSuspended}

          <div class="cta-row">
            <a class="cta-btn" href="/#finder">Check Your Z-Score in Course Finder &rarr;</a>
            <a class="pill" href="/universities/">&larr; All Universities</a>
          </div>
        `,
      }),
    );
  }

  // 2. Stream summaries & individual pages
  const streamSummaries = STREAMS.map((s) => {
    const meta = STREAM_META[s.id];
    const list = enrichedCourses
      .filter((c) => isCourseEligibleForStudent(c, s.id, []))
      .sort((a, b) => {
        const ca = typeof a.cutoffs.Colombo === 'number' ? a.cutoffs.Colombo : -999;
        const cb = typeof b.cutoffs.Colombo === 'number' ? b.cutoffs.Colombo : -999;
        if (cb !== ca) return cb - ca;
        return a.courseName.localeCompare(b.courseName);
      });
    const uniCount = new Set(list.map((c) => c.university)).size;
    const allIslandCount = list.filter((c) => c.isAllIsland).length;
    const aptitudeCount = list.filter((c) => c.hasAptitudeTest).length;
    return { ...s, ...meta, list, uniCount, allIslandCount, aptitudeCount };
  });

  // /streams/ directory
  const streamDirCards = streamSummaries
    .map(
      (s) => `<a class="dir-card" href="/streams/${s.slug}/">
        <span class="dir-card-title">${esc(s.label)}</span>
        <span class="dir-card-meta">${s.list.length} eligible courses across ${s.uniCount} universities &bull; ${esc(s.description)}</span>
      </a>`,
    )
    .join('\n');

  writePage(
    'streams/index.html',
    renderLayout({
      title: 'Courses by G.C.E. (A/L) Subject Stream | Sri Lanka UGC 2025/2026',
      description:
        'Explore Sri Lankan State University degree programmes grouped across all 6 G.C.E. (A/L) streams: Physical Science, Biological Science, Commerce, Arts, ET, and BST.',
      canonicalPath: '/streams/',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'A/L Streams', path: '/streams/' },
      ],
      wide: true,
      bodyHtml: `
        <h1>State University Courses by A/L Stream</h1>
        <p class="updated">UGC Student Handbook 2025/2026 &bull; Cut-off Z-scores: ${esc(metadata.cutoffYear)}</p>
        <p>
          Select your G.C.E. (A/L) subject stream below to browse all eligible Sri Lankan state university degree
          programmes, read subject-combination rules, and compare historical 2024/2025 cut-off Z-scores.
        </p>
        <div class="dir-grid">${streamDirCards}</div>
        <div class="cta-row">
          <a class="cta-btn" href="/#finder">Filter by District &amp; Z-Score &rarr;</a>
          <a class="pill" href="/universities/">Browse by University</a>
        </div>
      `,
    }),
  );

  // 6 /streams/<slug>/ pages
  for (const s of streamSummaries) {
    const presets = STREAM_PRESETS[s.id] || [];
    const presetHtml = presets.length
      ? `<div class="pill-row" aria-label="Common subject combinations">${presets
          .map((p) => `<span class="pill">${esc(p.label)}</span>`)
          .join('')}</div>`
      : '';

    const guideHtml = s.guide.map((p) => `<p>${esc(p)}</p>`).join('\n');
    const otherStreams = streamSummaries
      .filter((o) => o.id !== s.id)
      .map((o) => `<a class="pill" href="/streams/${o.slug}/">${esc(o.label)}</a>`)
      .join('');

    const rowsHtml = s.list
      .map((c) => {
        const uMeta = UNI_META[c.university];
        const uniLink = `<a href="/universities/${uMeta.slug}/">${esc(uMeta.shortName)}</a>`;
        return `<tr>
          <td class="mono">${esc(c.uniCode)}</td>
          <td><strong>${esc(c.courseName)}</strong></td>
          <td>${uniLink}</td>
          <td class="mono num">${esc(fmtCutoff(c.cutoffs.Colombo))}</td>
          <td class="mono num">${esc(getCourseRangeText(c))}</td>
          <td>${getFlagsHtml(c)}</td>
        </tr>`;
      })
      .join('\n');

    const canonicalPath = `/streams/${s.slug}/`;
    sitemapUrls.push({ loc: canonicalPath, changefreq: 'monthly', priority: '0.8' });

    writePage(
      `streams/${s.slug}/index.html`,
      renderLayout({
        title: `${s.label} Stream Courses & 2024/2025 Cut-Offs | Sri Lanka UGC`,
        description: `Browse ${s.list.length} Sri Lankan state university courses open to ${s.label} stream students across ${s.uniCount} universities, with 2024/2025 cut-off Z-scores and subject guidance.`,
        canonicalPath,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'A/L Streams', path: '/streams/' },
          { name: s.label, path: canonicalPath },
        ],
        wide: true,
        bodyHtml: `
          <h1>${esc(s.label)} Stream &mdash; Eligible University Courses</h1>
          <p class="updated">UGC 2025/2026 Student Handbook &bull; Cut-Off Z-Scores: ${esc(metadata.cutoffYear)}</p>

          <div class="stat-grid">
            <div class="stat"><span class="stat-num">${s.list.length}</span><span class="stat-label">Eligible Courses</span></div>
            <div class="stat"><span class="stat-num">${s.uniCount}</span><span class="stat-label">Universities</span></div>
            <div class="stat"><span class="stat-num">${s.allIslandCount}</span><span class="stat-label">All-Island (*)</span></div>
            <div class="stat"><span class="stat-num">${s.aptitudeCount}</span><span class="stat-label">Aptitude Test (#)</span></div>
          </div>

          <h2>Subject Combination Guidance</h2>
          ${guideHtml}
          ${presets.length ? `<p class="sub-note"><strong>Common 3-subject combinations supported in the Course Finder:</strong></p>${presetHtml}` : ''}

          <h2>All Eligible Courses (${s.list.length})</h2>
          <p class="sub-note">
            Sorted by Colombo district cut-off (high to low). Showing the general stream list before narrowing by your
            exact 3 A/L subjects. Click any university name to view its full course directory.
          </p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th class="mono">Uni-Code</th>
                  <th>Course of Study</th>
                  <th>University</th>
                  <th class="mono num">Colombo</th>
                  <th class="mono num">25-District Range</th>
                  <th>Flags</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>

          <h2>Other A/L Streams</h2>
          <div class="pill-row">${otherStreams}</div>

          <div class="cta-row">
            <a class="cta-btn" href="/#finder">Filter by Your District, 3 Subjects &amp; Z-Score &rarr;</a>
            <a class="pill" href="/streams/">&larr; All Streams</a>
          </div>
        `,
      }),
    );
  }

  // 3. District cut-off pages (/districts/ hub + all 25 Sri Lankan districts)
  const slugify = (str) =>
    str
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const districtSummaries = districts.map((d) => {
    const slug = slugify(d);
    const list = [...enrichedCourses].sort((a, b) => {
      const ca = typeof a.cutoffs[d] === 'number' ? a.cutoffs[d] : -999;
      const cb = typeof b.cutoffs[d] === 'number' ? b.cutoffs[d] : -999;
      if (cb !== ca) return cb - ca;
      return a.courseName.localeCompare(b.courseName);
    });
    const numericVals = list.map((c) => c.cutoffs[d]).filter((v) => typeof v === 'number' && Number.isFinite(v));
    const nqcCount = list.length - numericVals.length;
    const maxCutoff = numericVals.length ? Math.max(...numericVals) : null;
    const minCutoff = numericVals.length ? Math.min(...numericVals) : null;
    return { name: d, slug, list, numericCount: numericVals.length, nqcCount, maxCutoff, minCutoff };
  });

  const districtDirCards = districtSummaries
    .map((d) => {
      const rangeStr =
        d.minCutoff !== null && d.maxCutoff !== null
          ? `${d.minCutoff.toFixed(4)} – ${d.maxCutoff.toFixed(4)}`
          : 'NQC';
      return `<a class="dir-card" href="/districts/${d.slug}/">
        <span class="dir-card-title">${esc(d.name)} District</span>
        <span class="dir-card-meta">${d.numericCount} cut-offs &bull; ${d.nqcCount} NQC &bull; Range: ${esc(rangeStr)}</span>
      </a>`;
    })
    .join('\n');

  writePage(
    'districts/index.html',
    renderLayout({
      title: 'Z-Score Cut-Off Marks by District (All 25 Districts) | Sri Lanka UGC 2024/2025',
      description:
        'Check 2024/2025 Sri Lanka university cut-off Z-scores for all 25 administrative districts including Colombo, Gampaha, Kandy, Galle, Kurunegala, Jaffna, Matara, and more.',
      canonicalPath: '/districts/',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Districts', path: '/districts/' },
      ],
      wide: true,
      bodyHtml: `
        <h1>Z-Score Cut-Off Marks by District (All 25 Districts)</h1>
        <p class="updated">UGC Student Handbook 2025/2026 &bull; Cut-off Z-scores: ${esc(metadata.cutoffYear)}</p>
        <p>
          Under Sri Lanka&rsquo;s university admission quota system, up to 55% of seats in most degree programmes are
          allocated on <strong>District Merit</strong> and up to 5% to underprivileged districts (except All-Island Merit
          <code>*</code> courses). Choose your administrative district below to browse all ${courses.length} active
          courses and 2024/2025 cut-off Z-scores.
        </p>
        <div class="dir-grid">${districtDirCards}</div>
        <div class="cta-row">
          <a class="cta-btn" href="/#finder">Filter by Your Z-Score &amp; 3 Subjects &rarr;</a>
          <a class="pill" href="/courses/">Popular Degree Categories</a>
        </div>
      `,
    }),
  );

  for (const d of districtSummaries) {
    const canonicalPath = `/districts/${d.slug}/`;
    sitemapUrls.push({ loc: canonicalPath, changefreq: 'monthly', priority: '0.75' });

    const otherDistricts = districtSummaries
      .filter((o) => o.slug !== d.slug)
      .map((o) => `<a class="pill" href="/districts/${o.slug}/">${esc(o.name)}</a>`)
      .join('');

    const rowsHtml = d.list
      .map((c) => {
        const uMeta = UNI_META[c.university];
        const uniLink = `<a href="/universities/${uMeta.slug}/">${esc(uMeta.shortName)}</a>`;
        return `<tr>
          <td class="mono">${esc(c.uniCode)}</td>
          <td><strong>${esc(c.courseName)}</strong></td>
          <td>${uniLink}</td>
          <td class="mono num">${esc(fmtCutoff(c.cutoffs[d.name]))}</td>
          <td class="mono num">${esc(getCourseRangeText(c))}</td>
          <td>${getFlagsHtml(c)}</td>
        </tr>`;
      })
      .join('\n');

    writePage(
      `districts/${d.slug}/index.html`,
      renderLayout({
        title: `${d.name} District Z-Score Cut-Off Marks 2024/2025 | CampusPotha UGC`,
        description: `Complete 2024/2025 university cut-off Z-scores for ${d.name} district across all ${courses.length} Sri Lankan state university degree programmes (after re-scrutiny).`,
        canonicalPath,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Districts', path: '/districts/' },
          { name: d.name, path: canonicalPath },
        ],
        wide: true,
        bodyHtml: `
          <h1>${esc(d.name)} District &mdash; 2024/2025 Cut-Off Z-Scores</h1>
          <p class="updated">UGC 2025/2026 Student Handbook &bull; ${esc(metadata.cutoffYear)}</p>

          <div class="stat-grid">
            <div class="stat"><span class="stat-num">${courses.length}</span><span class="stat-label">Active Courses</span></div>
            <div class="stat"><span class="stat-num">${d.numericCount}</span><span class="stat-label">Numeric Cut-Offs</span></div>
            <div class="stat"><span class="stat-num">${d.maxCutoff !== null ? d.maxCutoff.toFixed(4) : 'NQC'}</span><span class="stat-label">Highest Cut-Off</span></div>
            <div class="stat"><span class="stat-num">${d.nqcCount}</span><span class="stat-label">NQC in ${esc(d.name)}</span></div>
          </div>

          <p>
            This directory lists every active Sri Lankan state university course alongside its previous-year
            <strong>${esc(d.name)} district cut-off Z-score</strong> (2024/2025 intake, after re-scrutiny) and the
            overall 25-district min&ndash;max range. Remember that courses marked <code>*</code> use 100% All-Island Merit,
            while <code>NQC</code> indicates no qualified candidates were selected from ${esc(d.name)} under that row.
          </p>

          <div class="pill-row" aria-label="Browse by A/L stream">${streamSummaries
            .map((st) => `<a class="pill" href="/streams/${st.slug}/">${esc(st.label)}</a>`)
            .join('')}</div>

          <h2>All Active Courses for ${esc(d.name)} District</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th class="mono">Uni-Code</th>
                  <th>Course of Study</th>
                  <th>University</th>
                  <th class="mono num">${esc(d.name)}</th>
                  <th class="mono num">25-District Range</th>
                  <th>Flags</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>

          <h2>Other Districts</h2>
          <div class="pill-row">${otherDistricts}</div>

          <div class="cta-row">
            <a class="cta-btn" href="/#finder">Check Your ${esc(d.name)} Z-Score in Course Finder &rarr;</a>
            <a class="pill" href="/districts/">&larr; All 25 Districts</a>
          </div>
        `,
      }),
    );
  }

  // 4. High-intent degree category pages (/courses/ hub + 8 popular search guides)
  const COURSE_CATEGORIES = [
    {
      slug: 'medicine',
      shortTitle: 'Medicine, Dental & Vet',
      title: 'Medicine, Dental Surgery & Veterinary Science Cut-Off Z-Scores 2024/2025',
      description:
        'Compare 2024/2025 Sri Lanka university cut-off Z-scores for Medicine (MBBS), Dental Surgery (BDS), Veterinary Science, Pharmacy, Physiotherapy, Nursing, and MLS.',
      intro: [
        'Medical and clinical health degrees are among the most competitive Biological Science programmes in Sri Lanka. All core medical, dental, veterinary, and allied health degrees strictly require Biology, Chemistry, and Physics at G.C.E. (A/L).',
        'Students offering Agriculture instead of Physics remain eligible for Biological Science and Agriculture degrees, but are not eligible for Medicine, Dental Surgery, Veterinary Science, or Allied Health Science programmes.',
      ],
      match: (c) =>
        /\b(MEDICINE|DENTAL|VETERINARY|PHARMACY|PHYSIOTHERAPY|NURSING|MEDICAL LABORATORY|RADIOGRAPHY|OPTOMETRY|SPEECH|OCCUPATIONAL THERAPY|HEALTH PROMOTION|AYURVEDA|SIDDHA|UNANI)\b/i.test(
          c.courseName,
        ),
    },
    {
      slug: 'engineering',
      shortTitle: 'Engineering Degrees',
      title: 'Sri Lanka State University Engineering Cut-Off Z-Scores 2024/2025',
      description:
        'Browse 2024/2025 cut-off Z-scores for Engineering (Moratuwa, Peradeniya, Ruhuna, Jaffna, SEUSL, SJP), EM, TM, and related engineering degree programmes.',
      intro: [
        'Core Bachelor of the Science of Engineering Honours degrees require Combined Mathematics, Physics, and Chemistry in the Physical Science stream. Candidates offering ICT instead of Chemistry are not eligible for core Engineering (008) but can apply for IT, Computer Science, AI, and Physical Science–ICT.',
        'Compare Colombo and 25-district ranges across all state engineering faculties below, and confirm specialized intakes such as Earth Resources Engineering (EM) and Textile & Apparel Engineering (TM) at University of Moratuwa.',
      ],
      match: (c) =>
        /\bENGINEERING\b/i.test(c.courseName) && !/\bENGINEERING TECHNOLOGY\b/i.test(c.courseName),
    },
    {
      slug: 'computer-science-it',
      shortTitle: 'CS, Software, AI & IT',
      title: 'Computer Science, Software Engineering, AI & IT Cut-Off Z-Scores 2024/2025',
      description:
        'Compare 2024/2025 Sri Lanka university cut-off Z-scores for Computer Science, Software Engineering, Artificial Intelligence, Data Science, IT, IS, and Cyber Security.',
      intro: [
        'Computing and IT programmes span multiple Sri Lankan universities — including UCSC, Moratuwa, Colombo, Peradeniya, Kelaniya, Sri Jayewardenepura, Ruhuna, Jaffna, and Vavuniya. Several degrees accept students from Physical Science (including Maths + Physics + ICT), Commerce, and even Technology streams depending on the Uni-Code.',
        'Pay close attention to G.C.E. (O/L) Mathematics/English prerequisites and aptitude test (#) requirements on selected IT and Information Systems degrees.',
      ],
      match: (c) =>
        /\b(COMPUTER SCIENCE|SOFTWARE ENGINEERING|ARTIFICIAL INTELLIGENCE|DATA SCIENCE|INFORMATION TECHNOLOGY|INFORMATION SYSTEMS|CYBER SECURITY|NETWORKING|ICT|COMPUTING)\b/i.test(
          c.courseName,
        ),
    },
    {
      slug: 'law',
      shortTitle: 'Law (LL.B.)',
      title: 'Sri Lanka University Law Degree (LL.B.) Cut-Off Z-Scores 2024/2025',
      description:
        'Check 2024/2025 cut-off Z-scores for Law (Uni-Code 025) at University of Colombo, University of Peradeniya, and University of Jaffna across all 25 districts.',
      intro: [
        'Bachelor of Laws (LL.B.) Honours programmes in Sri Lanka are open across multiple A/L streams (including Arts, Commerce, Biological Science, and Physical Science) subject to official UGC subject and O/L credit rules.',
        'Use the interactive Course Finder to inspect exact cut-offs for your district across Colombo (025A), Peradeniya (025B), and Jaffna (025E).',
      ],
      match: (c) => /\bLAW\b/i.test(c.courseName),
    },
    {
      slug: 'management-commerce',
      shortTitle: 'Management & Commerce',
      title: 'Management, Accounting, Finance & Commerce Cut-Off Z-Scores 2024/2025',
      description:
        'Explore 2024/2025 Sri Lanka university cut-off Z-scores for Management, Accountancy, Finance, Marketing, Business Science, Entrepreneurship, and Tourism degrees.',
      intro: [
        'Commerce and Management faculties form one of the largest undergraduate intakes across Sri Lankan state universities. Note that certain courses such as Management Studies (TV) and MIT have split-stream Section 9 cut-off rows depending on whether you apply from Commerce or another stream.',
        'Always verify your exact Uni-Code and any O/L English/Mathematics credit requirements inside the official UGC Student Handbook before submitting preferences.',
      ],
      match: (c) =>
        /\b(MANAGEMENT|COMMERCE|ACCOUNTING|ACCOUNTANCY|FINANCE|MARKETING|ENTREPRENEURSHIP|BUSINESS|ECONOMICS|TOURISM|HOSPITALITY|ESTATE|BANKING|INSURANCE|HUMAN RESOURCE)\b/i.test(
          c.courseName,
        ),
    },
    {
      slug: 'physical-science-ict',
      shortTitle: 'Physical & Applied Science',
      title: 'Physical Science, Physical Science–ICT & Applied Science Cut-Off Z-Scores 2024/2025',
      description:
        'View 2024/2025 cut-off Z-scores for Physical Science (013), Physical Science–ICT (108), Applied Sciences (015), Industrial Statistics, and Mathematics programmes.',
      intro: [
        'Physical Science, Physical Science–ICT, and Applied Science degrees provide flexible pathways into mathematics, physics, computing, statistics, and quantitative research careers. Students with Combined Maths + Physics + ICT qualify specifically for Physical Science–ICT (108) and selected Applied Science intakes.',
        'Check whether a degree is open to Maths + Physics + Chemistry only or also accepts ICT using our interactive subject-combination filter.',
      ],
      match: (c) =>
        /\b(PHYSICAL SCIENCE|APPLIED SCIENCE|STATISTICS|MATHEMATICS|PHYSICS|CHEMISTRY|INDUSTRIAL INFORMATION|FINANCIAL MATHEMATICS)\b/i.test(
          c.courseName,
        ),
    },
    {
      slug: 'technology-et-bst',
      shortTitle: 'Technology (ET & BST)',
      title: 'Engineering Technology (ET) & Biosystems Technology (BST) Cut-Offs 2024/2025',
      description:
        'Compare 2024/2025 Sri Lanka cut-off Z-scores for BET (Engineering Technology), BBST (Biosystems Technology), and Technology-stream ICT degree programmes.',
      intro: [
        'Sri Lanka’s Technology stream offers dedicated Honours degrees in Engineering Technology (BET), Biosystems Technology (BST / BBST), and Information Communication Technology (Uni-Code 104 for Technology stream applicants).',
        'Because multiple technology programmes share similar titles, double-check the exact Uni-Code and university when building your preference order.',
      ],
      match: (c) =>
        /\b(ENGINEERING TECHNOLOGY|BIOSYSTEMS TECHNOLOGY|TECHNOLOGY \(|TECH STREAM|FOOD TECHNOLOGY|AGRO TECHNOLOGY|BIOTECHNOLOGY)\b/i.test(
          c.courseName,
        ) || c.courseCode === '104',
    },
    {
      slug: 'aptitude-test-courses',
      shortTitle: 'Aptitude Test (#) Courses',
      title: 'All Sri Lanka University Aptitude & Practical Test (#) Courses 2025/2026',
      description:
        'Complete list of all 24 Sri Lankan state university degree programmes requiring an aptitude or practical test (#), with Uni-Codes and 2024/2025 cut-off Z-scores.',
      intro: [
        'Courses marked with # in the UGC Student Handbook require applicants to pass a university-conducted practical or aptitude test in addition to meeting A/L eligibility and Z-score cut-offs.',
        'Because test registration deadlines often close before or shortly after university application windows, check individual university websites and ugc.ac.lk early so you do not miss required exams.',
      ],
      match: (c) => Boolean(c.hasAptitudeTest),
    },
  ];

  const categorySummaries = COURSE_CATEGORIES.map((cat) => {
    const list = enrichedCourses
      .filter(cat.match)
      .sort((a, b) => {
        const ca = typeof a.cutoffs.Colombo === 'number' ? a.cutoffs.Colombo : -999;
        const cb = typeof b.cutoffs.Colombo === 'number' ? b.cutoffs.Colombo : -999;
        if (cb !== ca) return cb - ca;
        return a.courseName.localeCompare(b.courseName);
      });
    const uniCount = new Set(list.map((c) => c.university)).size;
    return { ...cat, list, uniCount };
  });

  const catDirCards = categorySummaries
    .map(
      (cat) => `<a class="dir-card" href="/courses/${cat.slug}/">
        <span class="dir-card-title">${esc(cat.shortTitle)}</span>
        <span class="dir-card-meta">${cat.list.length} courses across ${cat.uniCount} universities &bull; 2024/2025 cut-offs</span>
      </a>`,
    )
    .join('\n');

  writePage(
    'courses/index.html',
    renderLayout({
      title: 'Popular Sri Lanka University Degree Guides & Cut-Off Z-Scores | CampusPotha',
      description:
        'Browse popular Sri Lankan state university course categories including Medicine, Engineering, Computer Science & IT, Law, Management, Physical Science, ET/BST, and Aptitude Test (#) courses.',
      canonicalPath: '/courses/',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses/' },
      ],
      wide: true,
      bodyHtml: `
        <h1>Popular University Course Categories &amp; Cut-Offs</h1>
        <p class="updated">UGC Student Handbook 2025/2026 &bull; Cut-off Z-scores: ${esc(metadata.cutoffYear)}</p>
        <p>
          Looking for Medicine, Engineering, Computer Science, Law, Management, or Aptitude Test (<code>#</code>)
          cut-offs? Choose a popular degree category below to compare Uni-Codes, universities, and 2024/2025 Z-score
          ranges.
        </p>
        <div class="dir-grid">${catDirCards}</div>
        <div class="cta-row">
          <a class="cta-btn" href="/#finder">Open Interactive Course Finder &rarr;</a>
          <a class="pill" href="/districts/">Browse by District</a>
        </div>
      `,
    }),
  );

  for (const cat of categorySummaries) {
    const canonicalPath = `/courses/${cat.slug}/`;
    sitemapUrls.push({ loc: canonicalPath, changefreq: 'monthly', priority: '0.85' });

    const otherCats = categorySummaries
      .filter((o) => o.slug !== cat.slug)
      .map((o) => `<a class="pill" href="/courses/${o.slug}/">${esc(o.shortTitle)}</a>`)
      .join('');

    const rowsHtml = cat.list
      .map((c) => {
        const uMeta = UNI_META[c.university];
        const uniLink = `<a href="/universities/${uMeta.slug}/">${esc(uMeta.shortName)}</a>`;
        return `<tr>
          <td class="mono">${esc(c.uniCode)}</td>
          <td><strong>${esc(c.courseName)}</strong></td>
          <td>${uniLink}</td>
          <td class="mono num">${esc(fmtCutoff(c.cutoffs.Colombo))}</td>
          <td class="mono num">${esc(getCourseRangeText(c))}</td>
          <td>${getFlagsHtml(c)}</td>
        </tr>`;
      })
      .join('\n');

    writePage(
      `courses/${cat.slug}/index.html`,
      renderLayout({
        title: `${cat.title} | CampusPotha UGC`,
        description: cat.description,
        canonicalPath,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Courses', path: '/courses/' },
          { name: cat.shortTitle, path: canonicalPath },
        ],
        wide: true,
        bodyHtml: `
          <h1>${esc(cat.title)}</h1>
          <p class="updated">UGC 2025/2026 Student Handbook &bull; ${esc(metadata.cutoffYear)}</p>

          <div class="stat-grid">
            <div class="stat"><span class="stat-num">${cat.list.length}</span><span class="stat-label">Matching Courses</span></div>
            <div class="stat"><span class="stat-num">${cat.uniCount}</span><span class="stat-label">Universities</span></div>
            <div class="stat"><span class="stat-num">${cat.list.filter((c) => c.hasAptitudeTest).length}</span><span class="stat-label">Aptitude Test (#)</span></div>
            <div class="stat"><span class="stat-num">${cat.list.filter((c) => c.olRequirements).length}</span><span class="stat-label">With O/L Rules</span></div>
          </div>

          ${cat.intro.map((p) => `<p>${esc(p)}</p>`).join('\n')}

          <h2>Courses &amp; 2024/2025 Cut-Off Z-Scores</h2>
          <p class="sub-note">Sorted by Colombo district cut-off (high to low). Click any university name to explore its complete course directory.</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th class="mono">Uni-Code</th>
                  <th>Course of Study</th>
                  <th>University</th>
                  <th class="mono num">Colombo</th>
                  <th class="mono num">25-District Range</th>
                  <th>Flags</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>

          <h2>More Course Categories</h2>
          <div class="pill-row">${otherCats}</div>

          <div class="cta-row">
            <a class="cta-btn" href="/#finder">Filter by Your District &amp; Z-Score &rarr;</a>
            <a class="pill" href="/courses/">&larr; All Course Categories</a>
          </div>
        `,
      }),
    );
  }

  // Policy pages at end of sitemap
  sitemapUrls.push(
    { loc: '/privacy/', changefreq: 'yearly', priority: '0.5' },
    { loc: '/terms/', changefreq: 'yearly', priority: '0.5' },
    { loc: '/contact/', changefreq: 'yearly', priority: '0.5' },
  );

  const sitemapXml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemapUrls
      .map(
        (u) => `  <url>
    <loc>${SITE_URL}${u.loc}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
      )
      .join('\n') +
    `\n</urlset>\n`;

  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  console.log(
    `Generated ${uniSummaries.length} university pages + hub, ${streamSummaries.length} stream pages + hub, ${districtSummaries.length} district pages + hub, ${categorySummaries.length} course category pages + hub, and sitemap.xml (${sitemapUrls.length} URLs).`,
  );
}

main();
