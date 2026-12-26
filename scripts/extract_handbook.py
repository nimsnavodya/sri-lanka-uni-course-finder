"""
Extract structured university course data from the Sri Lanka UGC Student Handbook PDF.

Source (read-only): c:\\Users\\user\\Downloads\\student_handbook_english.pdf
  - Academic Year 2025/2026 handbook
  - Section 9 (PDF pp. 181-190): Cut-off Z-scores (Academic Year 2024/2025, A/L 2024 after re-scrutiny)
  - Section 5 (PDF pp. 149-155): Official Uni-Codes
  - Section 5 (PDF pp. 156-157): G.C.E. (O/L) requirements
  - Section 5 (PDF p. 158): Practical / Aptitude test list
  - Section 2.2 (PDF pp. 38-117): Course metadata (intake, duration, medium, degree programmes, eligibility)

Outputs:
  - src/data/handbookData.json
  - scripts/_prereqs_dump.txt (diagnostic summary of Section 2.2 rules per course code; gitignored? No, put in scratch or print)
"""

from __future__ import annotations

import json
import re
from pathlib import Path
import pymupdf

PDF_PATH = Path(r"c:\Users\user\Downloads\student_handbook_english.pdf")
ROOT = Path(__file__).resolve().parent.parent
OUT_JSON = ROOT / "src" / "data" / "handbookData.json"

# Per-university Arts medium of instruction (Handbook p. 34, PDF p. 41)
ARTS_MEDIUM_BY_UNI = {
    "UNIVERSITY OF COLOMBO": "Sinhala / Tamil / English",
    "UNIVERSITY OF PERADENIYA": "Sinhala / Tamil / English",
    "UNIVERSITY OF SRI JAYEWARDENEPURA": "Sinhala",
    "UNIVERSITY OF KELANIYA": "Sinhala",
    "UNIVERSITY OF JAFFNA": "Tamil",
    "UNIVERSITY OF RUHUNA": "Sinhala",
    "EASTERN UNIVERSITY, SRI LANKA": "Tamil",
    "SOUTH EASTERN UNIVERSITY OF SRI LANKA": "Tamil",
    "RAJARATA UNIVERSITY OF SRI LANKA": "Sinhala",
}

def clean_ws(s: str | None) -> str:
    if not s:
        return ""
    return re.sub(r"\s+", " ", s.replace("\u00a0", " ").replace("\uf0b5", "")).strip()


def norm_token(s: str) -> str:
    s = clean_ws(s).upper()
    s = s.replace("&", " AND ")
    s = s.replace("–", "-").replace("—", "-").replace("/", " ")
    s = s.replace("SWAMI ", "SWAMY ")
    s = s.replace("SRI PALEE", "SRIPALEE")
    s = s.replace("JAYEWARDENEPURA", "JAYEWARDENEPURA")
    s = s.replace("UNIVERSITY OF JAYEWARDENEPURA", "UNIVERSITY OF SRI JAYEWARDENEPURA")
    s = s.replace("BIO.SC", "BIOLOGICAL SC")
    s = s.replace("BIO. SC", "BIOLOGICAL SC")
    s = s.replace("PHYSICAL SC.", "PHYSICAL SC")
    s = s.replace("BIOLOGICAL SC.", "BIOLOGICAL SC")
    s = s.replace("BIO RESOURCES", "BIORESOURCES")
    s = s.replace("AGRIBUSINESS", "AGRI BUSINESS")
    s = s.replace("ARTS(SAB)", "ARTS (SAB)")
    s = s.replace("ARTS-INFORMATION", "ARTS - INFORMATION")
    s = s.replace("INFORMATION COMMUNICATION TECHNOLOGY", "INFORMATION AND COMMUNICATION TECHNOLOGY")
    s = s.replace("MANAGEMENT AND INFORMATION TECHNOLOGY(SEUSL)", "MANAGEMENT AND INFORMATION TECHNOLOGY (SEUSL)")
    s = s.replace("PHYSICAL SCIENCE -ICT", "PHYSICAL SCIENCE - ICT")
    s = s.replace("ENGINEERING (EM)", "ENGINEERING (EM)")
    s = s.replace("ENGINEERING (TM)", "ENGINEERING (TM)")
    s = s.replace("LANAKA", "LANKA")
    s = re.sub(r"[.,:;'\"]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def norm_uni(u: str) -> str:
    u = norm_token(u)
    # Collapse common university name variations between Section 9 and Section 5
    aliases = {
        "UNIVERSITY OF COLOMBO - SRI PALEE CAMPUS": "SRIPALEE CAMPUS UNIVERSITY OF COLOMBO",
        "UNIVERSITY OF COLOMBO - SRIPALEE CAMPUS": "SRIPALEE CAMPUS UNIVERSITY OF COLOMBO",
        "SRIPALEE CAMPUS UNIVERSITY OF COLOMBO": "SRIPALEE CAMPUS UNIVERSITY OF COLOMBO",
        "TRINCOMALEE CAMPUS EASTERN UNIVERSITY SRI LANKA": "TRINCOMALEE CAMPUS EASTERN UNIVERSITY SRI LANKA",
        "SWAMY VIPULANANDA INSTITUTE OF AESTHETIC STUDIES": "SWAMY VIPULANANDA INSTITUTE OF AESTHETIC STUDIES EASTERN UNIVERSITY SRI LANKA",
        "SWAMY VIPULANANDA INSTITUTE OF AESTHETIC STUDIES EASTERN UNIVERSITY SRI LANKA": "SWAMY VIPULANANDA INSTITUTE OF AESTHETIC STUDIES EASTERN UNIVERSITY SRI LANKA",
        "GAMPAHA WICKRAMARACHCHI UNIVERSITY OF INDIGENOUS MEDICINE": "GAMPAHA WICKRAMARACHCHI UNIVERSITY OF INDIGENOUS MEDICINE SRI LANKA",
        "GAMPAHA WICKRAMARACHCHI UNIVERSITY OF INDIGENOUS MEDICINE SRI LANKA": "GAMPAHA WICKRAMARACHCHI UNIVERSITY OF INDIGENOUS MEDICINE SRI LANKA",
        "UNIVERSITY OF VAVUNIYA": "UNIVERSITY OF VAVUNIYA SRI LANKA",
        "UNIVERSITY OF THE VISUAL AND PERFORMING ARTS": "UNIVERSITY OF THE VISUAL AND PERFORMING ARTS",
    }
    return aliases.get(u, u)


def norm_course_key(c: str) -> str:
    c = norm_token(c)
    c = c.replace("HONOURS", "").replace("(HONS)", "")
    c = c.replace(" - ", " ").replace("-", " ")
    c = re.sub(r"\s+", " ", c).strip()
    return c


def title_case_district(d: str) -> str:
    return " ".join(w.capitalize() for w in clean_ws(d).split())


def extract_unicodes(doc: pymupdf.Document) -> list[dict]:
    entries = []
    for p in range(148, 155):  # PDF pages 149-155
        tabs = doc[p].find_tables().tables
        if not tabs:
            continue
        rows = tabs[0].extract()
        for r in rows[1:]:
            course = clean_ws(r[1])
            uni = clean_ws(r[2])
            code = clean_ws(r[3]).upper()
            if not code or not re.match(r"^\d{3}[A-Z]$", code):
                continue
            entries.append({
                "course": course,
                "university": uni,
                "uniCode": code,
                "courseCode": code[:3],
                "_ck": norm_course_key(course),
                "_uk": norm_uni(uni),
            })
    return entries


def extract_ol_requirements(doc: pymupdf.Document) -> dict[str, dict]:
    """Return mapping uniCode -> {summary: str, details: dict, note: str|None}"""
    reqs: dict[str, dict] = {}
    subjects = ["Sin. Lang.", "Eng.", "Mat.", "Sci.", "Tam. Lang."]
    subject_full = {
        "Sin. Lang.": "Sinhala Lang.",
        "Eng.": "English",
        "Mat.": "Mathematics",
        "Sci.": "Science",
        "Tam. Lang.": "Tamil Lang.",
    }
    for p in (155, 156):  # PDF pages 156-157
        tabs = doc[p].find_tables().tables
        if not tabs:
            continue
        rows = tabs[0].extract()
        for r in rows[2:]:
            raw_codes = clean_ws(r[0])
            if not raw_codes:
                continue
            codes = re.findall(r"\d{3}[A-Z]", raw_codes)
            details = {}
            parts = []
            either_lang = []
            for idx, subj in enumerate(subjects):
                val = clean_ws(r[2 + idx])
                if not val:
                    continue
                is_either = "*" in val
                grade = val.replace("*", "").strip()
                details[subject_full[subj]] = grade + (" (either Sin/Tam)" if is_either else "")
                if is_either:
                    either_lang.append((subject_full[subj], grade))
                else:
                    parts.append(f"{subject_full[subj]} ({grade})")
            if either_lang:
                grade = either_lang[0][1]
                parts.insert(0, f"Sinhala or Tamil ({grade})")
            summary = "O/L: " + ", ".join(parts) if parts else ""
            note = "Minimum height 4' 10\" and no deformity (Nursing Minute)." if any(c.startswith("037") for c in codes) else None
            for code in codes:
                reqs[code] = {
                    "summary": summary,
                    "details": details,
                    "note": note,
                }
    return reqs


def extract_aptitude_codes(doc: pymupdf.Document) -> set[str]:
    text = doc[157].get_text("text")  # PDF p. 158
    return set(re.findall(r"\b(\d{3}[A-Z])\b", text))


def extract_section_2_2_metadata(doc: pymupdf.Document) -> dict[str, dict]:
    """
    Scan Section 2.2 (PDF pp. 38-117) and collect course metadata per 3-digit course code.
    """
    full_pages = []
    for p in range(37, 117):  # PDF pages 38-117
        txt = doc[p].get_text("text")
        # Remove standard running header lines
        lines = [
            ln for ln in txt.splitlines()
            if not re.match(r"^\s*-\s*\d+\s*-\s*$", ln)
            and "ACADEMIC YEAR 2025/2026" not in ln
            and "UNIVERSITY GRANTS COMMISSION" not in ln
        ]
        full_pages.append((p + 1, "\n".join(lines)))

    full_text = "\n".join(t for _, t in full_pages)

    # Find all section headings with a course code nearby
    heading_pat = re.compile(
        r"(?:^|\n)(2\.2\.\d+(?:\.\d+)?)\s+([^\n]+)",
    )
    matches = list(heading_pat.finditer(full_text))

    # Build blocks between consecutive real headings
    blocks = []
    for i, m in enumerate(matches):
        sec = m.group(1)
        title = clean_ws(m.group(2))
        if sec.count(".") < 3 and sec not in ("2.2.7",):
            continue
        if title.lower().startswith("of this"):
            continue
        start = m.start()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(full_text)
        body = full_text[start:end]
        blocks.append((sec, title, body))

    # Also capture the numbered Arts exceptions 1..11 inside PDF pp. 42-47 (course codes 020, 041, 021, 029, 031, 063, 064, 068, 069, 070, 071, 072, 085, 105)
    arts_exc_text = "\n".join(t for p, t in full_pages if 42 <= p <= 47)
    exc_pat = re.compile(r"(?:^|\n)(\d{1,2})\.\s+(Course(?:s)? of Study[^\n]+(?:\n[^\n]{0,100})?)")
    exc_matches = list(exc_pat.finditer(arts_exc_text))
    for i, m in enumerate(exc_matches):
        num = m.group(1)
        start = m.start()
        end = exc_matches[i + 1].start() if i + 1 < len(exc_matches) else len(arts_exc_text)
        body = arts_exc_text[start:end]
        blocks.append((f"2.2.1.1.{num}", clean_ws(m.group(2)), body))

    meta: dict[str, dict] = {}
    for sec, title, body in blocks:
        # Find course code(s) near the top of the block (first 700 chars)
        head = body[:700]
        codes = re.findall(r"Course\s+Codes?\s*[:\-–]?\s*(\d{3})", head, re.I)
        # Also catch multi-code listings like "(Course Codes : Mass Media - 020; Performing Arts - 041)"
        multi_block = re.search(r"Course\s+Codes?\s*[:\-–]\s*([^\)]+)\)", head, re.I)
        if multi_block:
            codes = re.findall(r"\b(\d{3})\b", multi_block.group(1))
        if not codes:
            continue

        # Parse intakes
        intakes = {}
        intake_multi = re.search(r"Proposed\s+Intakes?\s*[:\-–]\s*([^\)]+)\)", head, re.I)
        if intake_multi:
            txt_i = intake_multi.group(1)
            nums = re.findall(r"\b(\d+)\b", txt_i)
            if len(codes) == 1 and len(nums) == 1:
                intakes[codes[0]] = int(nums[0])
            elif len(codes) == len(nums):
                for c, n in zip(codes, nums):
                    intakes[c] = int(n)
            else:
                # pair by label
                pairs = re.findall(r"([A-Za-z &]+?)\s*[-–:]\s*(\d+)", txt_i)
                for lbl, n in pairs:
                    lbl_l = lbl.lower()
                    if "mass media" in lbl_l:
                        intakes["020"] = int(n)
                    elif "performing" in lbl_l:
                        intakes["041"] = int(n)
                    elif "music" in lbl_l:
                        intakes["068"] = int(n)
                    elif "dance" in lbl_l:
                        intakes["069"] = int(n)
                    elif "drama" in lbl_l:
                        intakes["071"] = int(n)
                    elif "visual & tech" in lbl_l:
                        intakes["072"] = int(n)
                    elif "visual arts" in lbl_l:
                        intakes["085"] = int(n)
                    elif "art & design" in lbl_l:
                        intakes["070"] = int(n)
        else:
            m_int = re.search(r"Proposed\s+Intake\s*[:\-–]?\s*(\d+)", head, re.I)
            if m_int and len(codes) == 1:
                intakes[codes[0]] = int(m_int.group(1))

        # Duration
        dur_match = re.search(
            r"Duration\s*(?:of the degree programme[s]?\s*(?:is|are))?\s*[:\-–]?\s*(?:0?(\d))\s*(?:\(\d+\))?\s*years?",
            body,
            re.I,
        )
        duration = None
        if dur_match:
            duration = f"{int(dur_match.group(1))} years"
        else:
            dur_match2 = re.search(r"0?([3-6])\s*(?:\(0?[3-6]\))?\s*years?", body, re.I)
            if dur_match2:
                duration = f"{int(dur_match2.group(1))} years"

        # Medium
        med_match = re.search(
            r"Medium(?:\s+of\s+instructions?)?\s*(?:is|are)?\s*[:\-–]?\s*([A-Za-z/,&\s]{3,45}?)(?:\n|\.|•|)",
            body,
            re.I,
        )
        medium = None
        if med_match:
            m_raw = clean_ws(med_match.group(1))
            found_langs = [lg for lg in ("Sinhala", "Tamil", "English") if lg.lower() in m_raw.lower()]
            if found_langs:
                medium = " / ".join(found_langs)

        # Degree programme line
        deg_match = re.search(
            r"Degree\s+Programme(?:s)?\s*[:\-–]\s*([^\n]+(?:\n[^\n•]{0,80})?)",
            body,
            re.I,
        )
        degree = clean_ws(deg_match.group(1)) if deg_match else None
        if degree and len(degree) > 180:
            degree = degree[:180].rsplit(" ", 1)[0] + "..."

        # Eligibility excerpt for reference
        elig_snippet = clean_ws(body)[:1200]

        for c in codes:
            existing = meta.get(c, {})
            # Prefer specific non-shared block if we already have one
            entry = {
                "section": sec,
                "title": title,
                "proposedIntake": intakes.get(c) or existing.get("proposedIntake"),
                "duration": duration or existing.get("duration"),
                "medium": medium or existing.get("medium"),
                "degree": degree or existing.get("degree"),
                "eligibilityExcerpt": existing.get("eligibilityExcerpt") or elig_snippet,
            }
            # Sum intakes only if not already set from a single-code block
            if c in meta and c in intakes and sec.startswith("2.2.1.1."):
                # Multiple institutions share 068/069/071; keep highest or combined note
                prev_i = meta[c].get("proposedIntake")
                if prev_i and intakes[c] != prev_i and c in ("068", "069", "071"):
                    entry["proposedIntake"] = prev_i + intakes[c]
            meta[c] = entry

    return meta


SUSPENDED_GWUIM_COURSES = {
    "SERVICE MANAGEMENT": "Temporarily suspended for Academic Year 2025/2026 due to an ongoing curriculum review (Handbook p. 48).",
    "INDIGENOUS MEDICINAL RESOURCES": "Temporarily suspended for Academic Year 2025/2026 due to an ongoing curriculum review (Handbook p. 66).",
    "HEALTH INFORMATION AND COMMUNICATION TECHNOLOGY": "Temporarily suspended for Academic Year 2025/2026 due to an ongoing curriculum review (Handbook p. 109).",
    "HEALTH TOURISM AND HOSPITALITY MANAGEMENT": "Temporarily suspended for Academic Year 2025/2026 due to an ongoing curriculum review (Handbook p. 109).",
    "BIOMEDICAL TECHNOLOGY": "Temporarily suspended for Academic Year 2025/2026 due to an ongoing curriculum review (Handbook p. 109).",
    "INDIGENOUS PHARMACEUTICAL TECHNOLOGY": "Temporarily suspended for Academic Year 2025/2026 due to an ongoing curriculum review (Handbook p. 109).",
    "YOGA AND PARAPSYCHOLOGY": "Temporarily suspended for Academic Year 2025/2026 due to an ongoing curriculum review (Handbook p. 109).",
    "SOCIAL STUDIES IN INDIGENOUS KNOWLEDGE": "Temporarily suspended for Academic Year 2025/2026 due to an ongoing curriculum review (Handbook p. 109).",
}


def parse_cutoff_label(raw_label: str) -> dict:
    label = clean_ws(raw_label)
    # Extract bracketed stream variant if any, e.g. [Arts Stream], [Commerce Stream], [Any subject combination]
    stream_variant = None
    m_br = re.search(r"\[([^\]]+)\]", label)
    if m_br:
        bracket_text = clean_ws(m_br.group(1))
        if "STREAM" in bracket_text.upper() or "COMBINATION" in bracket_text.upper():
            stream_variant = bracket_text
            label = clean_ws(label[:m_br.start()] + " " + label[m_br.end():])

    # Extract the LAST parenthesized group as university name
    end_idx = label.rfind(")")
    if end_idx == -1:
        raise ValueError(f"Could not find closing parenthesis for university in: {raw_label!r}")
    depth = 0
    start_idx = -1
    for i in range(end_idx, -1, -1):
        if label[i] == ")":
            depth += 1
        elif label[i] == "(":
            depth -= 1
            if depth == 0:
                start_idx = i
                break
    if start_idx == -1:
        raise ValueError(f"Unbalanced parentheses in: {raw_label!r}")

    university = clean_ws(label[start_idx + 1 : end_idx])
    course_part = clean_ws(label[:start_idx])

    # Catch parenthesized stream variant on MIT (e.g. "(BIO SCIENCE STREAM)" / "(OTHER STREAM)")
    m_mit = re.search(r"\((BIO SCIENCE STREAM|OTHER STREAM)\)", course_part, re.I)
    if m_mit:
        stream_variant = clean_ws(m_mit.group(1)).title()
        course_part = clean_ws(course_part[:m_mit.start()] + " " + course_part[m_mit.end():])

    is_all_island = "*" in course_part
    has_aptitude = "#" in course_part

    course_name = clean_ws(course_part.replace("*", "").replace("#", ""))
    return {
        "rawLabel": clean_ws(raw_label),
        "courseName": course_name,
        "university": university,
        "isAllIsland": is_all_island,
        "hasAptitudeTest": has_aptitude,
        "streamVariant": stream_variant,
    }


def match_unicode(parsed: dict, unicodes: list[dict], lookup_exact: dict) -> dict | None:
    ck = norm_course_key(parsed["courseName"])
    uk = norm_uni(parsed["university"])

    # Manual aliases for known Section 9 vs Section 5 naming differences
    manual_course_map = {
        "ARTS (SAB) A": "ARTS (SAB)",
        "ARTS (SAB) B": "ARTS (SAB)",
        "ARTS (SP) MASS MEDIA": "ARTS (SP) MASS MEDIA",
        "ARTS (SP) PERFORMING ARTS": "ARTS (SP) PERFORMING ARTS",
        "ARTS INFORMATION TECHNOLOGY": "ARTS INFORMATION TECHNOLOGY",
        "MANAGEMENT AND INFORMATION TECHNOLOGY (MIT)": "MANAGEMENT AND INFORMATION TECHNOLOGY (MIT)",
        "MANAGEMENT AND INFORMATION TECHNOLOGY (SEUSL)": "MANAGEMENT AND INFORMATION TECHNOLOGY (SEUSL)",
        "BUSINESS INFORMATION SYSTEMS (BIS)": "BUSINESS INFORMATION SYSTEMS (BIS)",
        "AGRI BUSINESS MANAGEMENT": "AGRI BUSINESS MANAGEMENT",
        "AGRIBUSINESS MANAGEMENT": "AGRI BUSINESS MANAGEMENT",
        "AQUATIC BIORESOURCES": "AQUATIC BIORESOURCES",
        "URBAN BIORESOURCES": "URBAN BIORESOURCES",
        "VISUAL AND TECHNOLOGICAL ARTS": "VISUAL AND TECHNOLOGICAL ARTS",
        "FOOD SCIENCE AND NUTRITION": "FOOD SCIENCE AND NUTRITION",
        "FOOD SCIENCE AND TECHNOLOGY": "FOOD SCIENCE AND TECHNOLOGY",
        "INFORMATION AND COMMUNICATION TECHNOLOGY": "INFORMATION AND COMMUNICATION TECHNOLOGY (ICT)",
        "INFORMATION AND COMMUNICATION TECHNOLOGY (ICT)": "INFORMATION AND COMMUNICATION TECHNOLOGY (ICT)",
        "INFORMATION COMMUNICATION TECHNOLOGY": "INFORMATION AND COMMUNICATION TECHNOLOGY (ICT)",
        "PHYSICAL SCIENCE ICT": "PHYSICAL SCIENCE INFORMATION AND COMMUNICATION TECHNOLOGY (PHYSICAL SCIENCE ICT)",
        "ENGINEERING (EM)": "ENGINEERING (EM)",
        "ENGINEERING (TM)": "ENGINEERING (TM)",
        "ENGINEERING": "ENGINEERING",
        "APPLIED SCIENCES (BIO SC)": "APPLIED SCIENCES (BIOLOGICAL SC)",
        "APPLIED SCIENCES (BIOLOGICAL SC)": "APPLIED SCIENCES (BIOLOGICAL SC)",
        "APPLIED SCIENCES (PHYSICAL SC)": "APPLIED SCIENCES (PHYSICAL SC)",
        "APPLIED SCIENCES (PHY SC)": "APPLIED SCIENCES (PHYSICAL SC)",
        "HEALTH PROMOTION": "HEALTH PROMOTION",
        "SPEECH AND HEARING SCIENCES": "SPEECH AND HEARING SCIENCES",
        "MEDICAL LABORATORY SCIENCES": "MEDICAL LABORATORY SCIENCES",
        "BIOCHEMISTRY AND MOLECULAR BIOLOGY": "BIOCHEMISTRY AND MOLECULAR BIOLOGY",
        "AGRICULTURAL TECHNOLOGY AND MANAGEMENT": "AGRICULTURAL TECHNOLOGY AND MANAGEMENT",
        "ANIMAL PRODUCTION AND FOOD TECHNOLOGY": "ANIMAL PRODUCTION AND FOOD TECHNOLOGY",
        "TOURISM AND HOSPITALITY MANAGEMENT": "TOURISM AND HOSPITALITY MANAGEMENT",
        "HOSPITALITY TOURISM AND EVENTS MANAGEMENT": "HOSPITALITY TOURISM AND EVENTS MANAGEMENT",
        "TRANSLATION STUDIES": "TRANSLATION STUDIES",
        "FILM AND TELEVISION STUDIES": "FILM AND TELEVISION STUDIES",
        "TEACHING ENGLISH AS A SECOND LANGUAGE (TESL)": "TEACHING ENGLISH AS A SECOND LANGUAGE (TESL)",
        "DRAMA AND THEATRE": "DRAMA AND THEATRE",
        "ART AND DESIGN": "ART AND DESIGN",
        "FASHION DESIGN AND PRODUCT DEVELOPMENT": "FASHION DESIGN AND PRODUCT DEVELOPMENT",
        "ENGLISH LANGUAGE AND APPLIED LINGUISTICS": "ENGLISH LANGUAGE AND APPLIED LINGUISTICS",
        "FINANCIAL MATHEMATICS AND INDUSTRIAL STATISTICS": "FINANCIAL MATHEMATICS AND INDUSTRIAL STATISTICS",
        "INDUSTRIAL STATISTICS AND MATHEMATICAL FINANCE": "INDUSTRIAL STATISTICS AND MATHEMATICAL FINANCE",
        "STATISTICS AND OPERATIONS RESEARCH": "STATISTICS AND OPERATIONS RESEARCH",
        "FISHERIES AND MARINE SCIENCES": "FISHERIES AND MARINE SCIENCES",
        "MARINE AND FRESHWATER SCIENCES": "MARINE AND FRESHWATER SCIENCES",
        "ENVIRONMENTAL CONSERVATION AND MANAGEMENT": "ENVIRONMENTAL CONSERVATION AND MANAGEMENT",
        "ANIMAL SCIENCE AND FISHERIES": "ANIMAL SCIENCE AND FISHERIES",
        "ENTREPRENEURSHIP AND MANAGEMENT": "ENTREPRENEURSHIP AND MANAGEMENT",
        "MINERAL RESOURCES AND TECHNOLOGY": "MINERAL RESOURCES AND TECHNOLOGY",
        "COMPUTER SCIENCE AND TECHNOLOGY": "COMPUTER SCIENCE AND TECHNOLOGY",
        "INFORMATION TECHNOLOGY AND MANAGEMENT": "INFORMATION TECHNOLOGY AND MANAGEMENT",
        "INFORMATION TECHNOLOGY (IT)": "INFORMATION TECHNOLOGY (IT)",
        "URBAN INFORMATICS AND PLANNING": "URBAN INFORMATICS AND PLANNING",
        "MANAGEMENT AND PUBLIC POLICY": "MANAGEMENT AND PUBLIC POLICY",
        "REAL ESTATE MANAGEMENT AND VALUATION": "REAL ESTATE MANAGEMENT AND VALUATION",
        "PEACE AND CONFLICT RESOLUTION": "PEACE AND CONFLICT RESOLUTION",
        "AYURVEDA MEDICINE AND SURGERY": "AYURVEDA MEDICINE AND SURGERY",
        "UNANI MEDICINE AND SURGERY": "UNANI MEDICINE AND SURGERY",
        "SIDDHA MEDICINE AND SURGERY": "SIDDHA MEDICINE AND SURGERY",
        "QUANTITATIVE SURVEYING": "QUANTITY SURVEYING",
        "SPORTS SCIENCE AND MANAGEMENT": "SPORTS SCIENCE AND MANAGEMENT",
    }

    ck_mapped = manual_course_map.get(ck, ck)

    # Special case: Kelaniya "SPORTS SCIENCE & MANAGEMENT" in 2024/2025 table = "SPORTS SCIENCE" (141D) in 2025/2026 handbook
    if ck_mapped == "SPORTS SCIENCE AND MANAGEMENT" and uk == "UNIVERSITY OF KELANIYA":
        for u in unicodes:
            if u["uniCode"] == "141D":
                return u

    # Special case: Distinguish multi-stream ICT (038K/038R) from Technology-stream ICT (104A..104U)
    raw_up = parsed["courseName"].upper()
    if "INFORMATION" in raw_up and "COMMUNICATION TECHNOLOGY" in raw_up:
        target_prefix = "038" if "(ICT)" in raw_up else "104"
        for u in unicodes:
            if u["_uk"] == uk and u["courseCode"] == target_prefix:
                return u

    # Special case: split rows for Management Studies (TV) - A / B
    if ck_mapped in ("MANAGEMENT STUDIES (TV) A", "MANAGEMENT STUDIES (TV) B"):
        for u in unicodes:
            if u["_uk"] == uk and u["courseCode"] == "022":
                return u

    # Special case: MIT Bio Science / Other Stream
    if "MANAGEMENT AND INFORMATION TECHNOLOGY (MIT)" in ck_mapped:
        for u in unicodes:
            if u["uniCode"] == "027D":
                return u

    if (ck_mapped, uk) in lookup_exact:
        return lookup_exact[(ck_mapped, uk)]
    if (ck, uk) in lookup_exact:
        return lookup_exact[(ck, uk)]

    # Fallback: same normalized university and prefix/substring match
    candidates = [u for u in unicodes if u["_uk"] == uk]
    for u in candidates:
        if u["_ck"] == ck_mapped or u["_ck"] == ck:
            return u
    # Normalized alphanumeric only
    def alpha(s: str) -> str:
        return re.sub(r"[^A-Z0-9]", "", s)

    ac = alpha(ck_mapped)
    for u in candidates:
        if alpha(u["_ck"]) == ac:
            return u
    # Prefix check (e.g., ARTS (SP) / MASS MEDIA vs ARTS (SP) - MASS MEDIA)
    for u in candidates:
        if alpha(u["_ck"]).startswith(ac) or ac.startswith(alpha(u["_ck"])):
            if abs(len(alpha(u["_ck"])) - len(ac)) <= 12:
                return u
    return None


def main() -> None:
    doc = pymupdf.open(PDF_PATH)
    print(f"Opened {PDF_PATH} ({len(doc)} pages)")

    unicodes = extract_unicodes(doc)
    print(f"Extracted {len(unicodes)} Uni-Code entries from Section 5")
    lookup_exact = {(u["_ck"], u["_uk"]): u for u in unicodes}

    ol_reqs = extract_ol_requirements(doc)
    print(f"Extracted O/L requirements for {len(ol_reqs)} Uni-Codes")

    aptitude_codes = extract_aptitude_codes(doc)
    print(f"Extracted {len(aptitude_codes)} Aptitude/Practical test Uni-Codes")

    sec22_meta = extract_section_2_2_metadata(doc)
    print(f"Extracted Section 2.2 metadata for {len(sec22_meta)} course codes")

    # Extract Section 9 cut-off Z-scores (PDF pp. 181-190 -> indices 180..189)
    districts: list[str] = []
    courses: list[dict] = []
    suspended_courses: list[dict] = []
    unmatched: list[dict] = []

    for p in range(180, 190):
        t = doc[p].find_tables().tables[0]
        rows = t.extract()
        hdr = rows[-1]
        page_districts = [
            (col_idx, title_case_district(cell))
            for col_idx, cell in enumerate(hdr)
            if cell and cell.strip() and "COURSE" not in cell.upper()
        ]
        if len(page_districts) != 25:
            raise RuntimeError(f"Page {p+1}: expected 25 districts, got {len(page_districts)}")
        if not districts:
            districts = [d for _, d in page_districts]
        elif [d for _, d in page_districts] != districts:
            raise RuntimeError(f"Page {p+1}: district column mismatch")

        # Reverse rows so printed top-to-bottom order is preserved
        for r in reversed(rows[:-1]):
            raw_label = r[1]
            if not raw_label or not raw_label.strip():
                continue
            parsed = parse_cutoff_label(raw_label)

            cutoffs: dict[str, float | str] = {}
            for col_idx, dist_name in page_districts:
                raw_val = clean_ws(r[col_idx])
                if raw_val.upper() == "NQC":
                    cutoffs[dist_name] = "NQC"
                else:
                    try:
                        cutoffs[dist_name] = float(raw_val)
                    except ValueError as exc:
                        raise ValueError(
                            f"Invalid cutoff '{raw_val}' for {parsed['rawLabel']} in {dist_name} (P{p+1})"
                        ) from exc

            # Check suspended GWUIM courses for 2025/2026
            cname_up = parsed["courseName"].upper()
            if "WICKRAMARACHCHI" in parsed["university"].upper() and cname_up in SUSPENDED_GWUIM_COURSES:
                suspended_courses.append({
                    "courseName": parsed["courseName"],
                    "university": parsed["university"],
                    "reason": SUSPENDED_GWUIM_COURSES[cname_up],
                    "cutoffs": cutoffs,
                })
                continue

            matched_u = match_unicode(parsed, unicodes, lookup_exact)
            if not matched_u:
                unmatched.append({"page": p + 1, **parsed})
                continue

            uni_code = matched_u["uniCode"]
            course_code = matched_u["courseCode"]
            m22 = sec22_meta.get(course_code, {})

            # Determine unique ID (handles split rows sharing a Uni-Code)
            uid = uni_code
            if parsed["streamVariant"]:
                sv_up = parsed["streamVariant"].upper()
                if "ARTS" in sv_up:
                    uid = f"{uni_code}-arts"
                elif "COMMERCE" in sv_up:
                    uid = f"{uni_code}-commerce"
                elif "BIO SCIENCE" in sv_up:
                    uid = f"{uni_code}-bio"
                elif "OTHER" in sv_up:
                    uid = f"{uni_code}-other"
                elif "BIOLOGICAL" in sv_up or "PHYSICAL" in sv_up:
                    uid = f"{uni_code}-science"
                elif "ANY" in sv_up:
                    uid = f"{uni_code}-any"
                else:
                    slug = re.sub(r"[^a-z0-9]+", "-", parsed["streamVariant"].lower()).strip("-")
                    uid = f"{uni_code}-{slug}"

            # Determine medium (special per-university override for Arts 019 & others)
            medium = m22.get("medium")
            if course_code == "019":
                medium = ARTS_MEDIUM_BY_UNI.get(parsed["university"].upper(), medium)
            elif course_code == "021":
                medium = "Sinhala / English"
            elif course_code == "063":
                medium = "English / Tamil"
            elif course_code == "064":
                medium = "Arabic / English"
            elif course_code in ("068", "069", "070", "071", "072", "085"):
                u_up = parsed["university"].upper()
                if "JAFFNA" in u_up or "SWAM" in u_up:
                    medium = "Tamil"
                elif "VISUAL & PERFORMING" in u_up or "JAYEWARDENEPURA" in u_up:
                    medium = "Sinhala"
            elif course_code in ("001", "002", "003", "006", "007", "008", "009", "010", "011", "013", "014", "015"):
                medium = "English"
            elif course_code == "104":
                medium = "English"

            # Determine duration overrides where handbook specifies accurately
            duration = m22.get("duration")
            if course_code in ("006", "013", "015"):
                duration = "3 years / 4 years (Hons)"
            elif course_code in ("008", "016", "017", "102", "103", "104"):
                duration = "4 years"
            elif course_code == "019":
                duration = "3 years / 4 years (Hons)"
            elif course_code == "022":
                duration = "3 years / 4 years (Hons)"
            elif course_code == "027":
                duration = "3 years / 4 years (Hons)"
            elif course_code == "038":
                duration = "3 years / 4 years (Hons)"
            elif course_code == "032":
                duration = "6 years (incl. internship)"
            elif course_code == "033":
                duration = "6 years (incl. internship)"
            elif course_code == "036":
                duration = "6 years (incl. internship)"

            # Proposed intake override for ICT (104) (Handbook p. 81 / PDF p. 88)
            intake = m22.get("proposedIntake")
            if course_code == "104" and not intake:
                intake = 1023

            # Human-friendly display course name (preserve handbook variant labels)
            display_course = parsed["courseName"]
            if course_code == "021" and parsed["streamVariant"]:
                display_course = f"ARTS (SAB) — {parsed['streamVariant']}"
            elif course_code == "022" and parsed["streamVariant"]:
                display_course = f"MANAGEMENT STUDIES (TV) — {parsed['streamVariant']}"
            elif course_code == "027" and parsed["streamVariant"]:
                display_course = f"MANAGEMENT & IT (MIT) — {parsed['streamVariant']}"
            elif course_code == "107" and parsed["streamVariant"]:
                display_course = f"FOOD BUSINESS MANAGEMENT — {parsed['streamVariant']}"
            elif course_code == "104":
                display_course = "INFORMATION COMMUNICATION TECHNOLOGY (ICT - Tech Stream)"
            elif course_code == "038":
                display_course = "INFORMATION & COMMUNICATION TECHNOLOGY (ICT - Multi-Stream)"
            elif uni_code == "141D":
                display_course = "SPORTS SCIENCE (formerly Sports Science & Management)"

            # Clean display university name
            display_uni = matched_u["university"]

            ol_info = ol_reqs.get(uni_code)
            has_apt = parsed["hasAptitudeTest"] or (uni_code in aptitude_codes)

            courses.append({
                "id": uid,
                "uniCode": uni_code,
                "courseCode": course_code,
                "courseName": display_course,
                "handbookCourseName": matched_u["course"],
                "university": display_uni,
                "isAllIsland": parsed["isAllIsland"],
                "hasAptitudeTest": has_apt,
                "streamVariant": parsed["streamVariant"],
                "duration": duration,
                "medium": medium,
                "proposedIntake": intake,
                "degree": m22.get("degree"),
                "olRequirements": ol_info["summary"] if ol_info else None,
                "olDetails": ol_info["details"] if ol_info else None,
                "olNote": ol_info["note"] if ol_info else None,
                "cutoffs": cutoffs,
            })

    print(f"Extracted {len(courses)} active matched courses + {len(suspended_courses)} suspended GWUIM courses across {len(districts)} districts")
    if unmatched:
        print(f"UNMATCHED ({len(unmatched)}):")
        for u in unmatched:
            print(f"  P{u['page']}: {u['courseName']} | {u['university']} (raw: {u['rawLabel']})")

    # Check unique IDs
    ids = [c["id"] for c in courses]
    if len(ids) != len(set(ids)):
        dups = [i for i in ids if ids.count(i) > 1]
        print(f"WARNING: Duplicate IDs found: {set(dups)}")

    payload = {
        "metadata": {
            "source": "University Grants Commission (UGC) Sri Lanka — Student Handbook Academic Year 2025/2026",
            "cutoffYear": "2024/2025 (G.C.E. A/L Examination 2024, after re-scrutiny)",
            "totalCourses": len(courses),
            "totalSuspended": len(suspended_courses),
            "totalDistricts": len(districts),
            "disclaimer": (
                "Cut-off Z-scores shown are from the previous academic year (2024/2025) and are provided "
                "only as guidance to understand demand patterns. Cut-off marks may vary between years."
            ),
        },
        "districts": districts,
        "courses": courses,
        "suspendedCourses": suspended_courses,
    }

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {OUT_JSON} ({OUT_JSON.stat().st_size / 1024:.1f} KB)")

    # Print summary of unique course codes for eligibility rule verification
    by_code: dict[str, list[str]] = {}
    for c in courses:
        by_code.setdefault(c["courseCode"], []).append(f"{c['uniCode']} {c['courseName']} @ {c['university']}")
    print(f"\nUnique course codes: {len(by_code)}")
    for code in sorted(by_code):
        m = sec22_meta.get(code, {})
        sample = by_code[code][0]
        print(f"  {code}: {sample} | dur={m.get('duration')} med={m.get('medium')} intake={m.get('proposedIntake')} count={len(by_code[code])}")


if __name__ == "__main__":
    main()
