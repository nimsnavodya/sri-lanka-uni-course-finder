"""Verify extracted src/data/handbookData.json against known handbook facts."""

from __future__ import annotations

import json
import math
import sys
from pathlib import Path

DATA_PATH = Path(__file__).resolve().parent.parent / "src" / "data" / "handbookData.json"

EXPECTED_DISTRICTS = [
    "Colombo", "Gampaha", "Kalutara", "Matale", "Kandy",
    "Nuwara Eliya", "Galle", "Matara", "Hambantota", "Jaffna",
    "Kilinochchi", "Mannar", "Mullaitivu", "Vavuniya", "Trincomalee",
    "Batticaloa", "Ampara", "Puttalam", "Kurunegala", "Anuradhapura",
    "Polonnaruwa", "Badulla", "Monaragala", "Kegalle", "Ratnapura",
]


def main() -> int:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    errors: list[str] = []

    districts = data["districts"]
    if districts != EXPECTED_DISTRICTS:
        errors.append(f"District list mismatch: {districts}")

    courses = data["courses"]
    suspended = data.get("suspendedCourses", [])
    if len(courses) != 258:
        errors.append(f"Expected 258 active courses, found {len(courses)}")
    if len(suspended) != 8:
        errors.append(f"Expected 8 suspended GWUIM courses, found {len(suspended)}")
    if len(courses) + len(suspended) != 266:
        errors.append(f"Expected 266 total Section 9 rows, found {len(courses) + len(suspended)}")

    # Unique IDs
    ids = [c["id"] for c in courses]
    if len(ids) != len(set(ids)):
        dups = sorted({i for i in ids if ids.count(i) > 1})
        errors.append(f"Duplicate course IDs: {dups}")

    # Validate every cutoff cell and Uni-Code
    for c in courses:
        if not c.get("uniCode") or len(c["uniCode"]) != 4:
            errors.append(f"Missing/invalid uniCode: {c.get('courseName')} @ {c.get('university')}")
        cutoffs = c.get("cutoffs", {})
        if set(cutoffs.keys()) != set(EXPECTED_DISTRICTS):
            errors.append(f"{c['id']}: missing districts")
        for dist, val in cutoffs.items():
            if val == "NQC":
                continue
            if not isinstance(val, (int, float)) or not math.isfinite(val):
                errors.append(f"{c['id']} [{dist}]: invalid cutoff {val!r}")
            elif val < -3.0 or val > 4.0:
                errors.append(f"{c['id']} [{dist}]: out-of-range cutoff {val}")

    by_id = {c["id"]: c for c in courses}

    def check(cid: str, dist: str, expected: float | str, **flags):
        if cid not in by_id:
            errors.append(f"Spot-check missing course id: {cid}")
            return
        row = by_id[cid]
        actual = row["cutoffs"].get(dist)
        if actual != expected:
            errors.append(f"Spot-check {cid} [{dist}]: expected {expected}, got {actual}")
        for k, v in flags.items():
            if row.get(k) != v:
                errors.append(f"Spot-check {cid} flag {k}: expected {v}, got {row.get(k)}")

    check("001A", "Colombo", 2.3517)
    check("008G", "Colombo", 2.0708)
    check("019A", "Colombo", 1.6852, isAllIsland=True)
    check("019A", "Ratnapura", 1.6852, isAllIsland=True)
    check("021L-arts", "Colombo", 1.3283, isAllIsland=True)
    check("021L-commerce", "Colombo", 1.1556, isAllIsland=True)
    check("069Y", "Colombo", -0.4587, hasAptitudeTest=True)

    # Check All-Island rows have identical non-NQC values across all districts
    for c in courses:
        if c["isAllIsland"]:
            vals = {v for v in c["cutoffs"].values() if v != "NQC"}
            if len(vals) > 1:
                errors.append(f"All-Island row {c['id']} has differing values: {vals}")

    # Summary stats
    apt_count = sum(1 for c in courses if c["hasAptitudeTest"])
    ai_count = sum(1 for c in courses if c["isAllIsland"])
    ol_count = sum(1 for c in courses if c.get("olRequirements"))
    unique_unis = len({c["university"] for c in courses})
    print(f"Active Courses: {len(courses)} | Suspended (GWUIM 2025/26): {len(suspended)} | Total Section 9 rows: {len(courses)+len(suspended)} | Universities/Institutes: {unique_unis}")
    print(f"All-Island (*): {ai_count} | Aptitude Test (#): {apt_count} | With O/L Reqs: {ol_count}")

    if errors:
        print(f"\nFAILED with {len(errors)} error(s):")
        for e in errors:
            print("  -", e)
        return 1

    print("\nALL VERIFICATION CHECKS PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
