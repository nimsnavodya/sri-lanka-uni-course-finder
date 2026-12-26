# Sri Lanka UGC University Course Finder

Find eligible Sri Lankan State University courses and compare your Z-score against official cut-off marks from the **UGC Student Handbook (Academic Year 2025/2026)** (previous year cut-offs: Academic Year 2024/2025, G.C.E. A/L 2024 after re-scrutiny).

## Features

- **District, Stream & Z-Score Matching** across all 25 districts and 6 A/L streams
- **1-Click Subject Presets & Custom 3-Subject Picker** (including the 4 official Arts Baskets, Maths + ICT, and Bio + Agriculture filtering)
- **Official UGC Uni-Codes**, Course Duration, Medium of Instruction, and Proposed Intake
- **Close / Borderline Courses** view with adjustable Z-score margin (`+0.05` / `+0.10` / `+0.20`)
- **All-Island Merit (`*`), Aptitude Test (`#`), and `NQC` Badges & Filters**
- **Course Details Modal** with A/L & O/L requirements and an all-25-districts cut-off comparison grid
- **My UGC Preference List** (bookmark, reorder, copy with Uni-Codes, print)
- **Light / Dark Mode** and responsive mobile-friendly layout

## Tech Stack

- React + Vite + Tailwind CSS
- Lucide Icons
- Vitest (unit tests)
- Python + PyMuPDF (data extraction script)

## Getting Started

```bash
npm install
npm run dev
```

## Disclaimer

Cut-off Z-scores are sourced from Section 9 of the UGC Student Handbook (Academic Year 2025/2026), representing Academic Year 2024/2025 admissions (G.C.E. A/L 2024 after re-scrutiny). They are provided strictly for guidance; cut-off marks vary between years. Always verify final eligibility on the official UGC website.
