#!/usr/bin/env python3
"""
Quant Resilience consistency check.
Run after ANY external edit (another model, another tool):
    python3 tools/check_consistency.py

Checks:
1. No literal <EOF> artifact lines in tracked text/JSON files.
2. All JSON files parse.
3. Every disclosure validates against the schema (if jsonschema is installed).
4. projects.json references existing disclosure files; ids are unique.
5. Every disclosure has all 4 domains (C1-C4), stage in {0,1,2,3,null},
   non-empty evidence_sources when stage >= 1 and grade is not "claim".
6. report_url (if github.io path) maps to an existing local file.
Exit code 0 = clean, 1 = problems found.
"""
import json, sys, os, glob, re

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
problems = []

# 1. EOF artifacts
for f in glob.glob("**/*.json", recursive=True) + glob.glob("**/*.md", recursive=True) + ["index.html"]:
    if f.startswith(".git"): continue
    try:
        with open(f, encoding="utf-8") as fh:
            for i, line in enumerate(fh, 1):
                if line.strip() == "<EOF>":
                    problems.append(f"{f}:{i}: literal <EOF> artifact line")
    except Exception as e:
        problems.append(f"{f}: unreadable ({e})")

# 2-3. JSON parse + schema validation
schema = None
try:
    import jsonschema
    schema = json.load(open("docs/specs/CRS-Schema-v0.1.json"))
except ImportError:
    print("note: jsonschema not installed; schema validation skipped (pip install jsonschema)")
except Exception as e:
    problems.append(f"schema unreadable: {e}")

disclosures = {}
for f in sorted(glob.glob("examples/*-disclosure.json")):
    try:
        d = json.load(open(f))
    except Exception as e:
        problems.append(f"{f}: invalid JSON ({e})")
        continue
    disclosures[os.path.basename(f)] = d
    if schema:
        try:
            jsonschema.validate(d, schema)
        except Exception as e:
            problems.append(f"{f}: schema violation: {str(e)[:200]}")

# 4. projects.json
try:
    pj = json.load(open("projects.json"))
except Exception as e:
    problems.append(f"projects.json: invalid JSON ({e})")
    pj = []
ids = []
for p in pj:
    ids.append(p.get("id"))
    url = p.get("disclosure_url", "")
    if not os.path.exists(url):
        problems.append(f"projects.json: {p.get('id')} -> missing file {url}")
if len(ids) != len(set(ids)):
    problems.append("projects.json: duplicate ids")

# 5. domain coverage per disclosure
for name, d in disclosures.items():
    found = {x.get("domain_id") for x in d.get("disclosures", [])}
    missing = {"C1", "C2", "C3", "C4"} - found
    if missing:
        problems.append(f"{name}: missing domains {sorted(missing)}")
    for x in d.get("disclosures", []):
        st = x.get("stage")
        if st not in (0, 1, 2, 3, None):
            problems.append(f"{name}/{x.get('domain_id')}: bad stage {st!r}")
        if st is not None and st >= 1:
            srcs = x.get("evidence_sources") or []
            if not srcs:
                problems.append(f"{name}/{x.get('domain_id')}: stage {st} without evidence sources")
            elif not any(s.get("grade") in ("doc", "chain") for s in srcs):
                # stage >= 1 with only claim-grade sources is allowed for C4-style plans,
                # but C2/C3 need at least doc or chain
                if x.get("domain_id") in ("C2", "C3"):
                    problems.append(f"{name}/{x.get('domain_id')}: stage {st} but only claim-grade evidence")

# 5b. cross-file metadata consistency: standard_version must be identical everywhere
versions = set()
for name, d in disclosures.items():
    v = d.get("metadata", {}).get("standard_version")
    if v is None:
        problems.append(f"{name}: metadata.standard_version missing")
    else:
        versions.add(v)
if len(versions) > 1:
    problems.append(f"metadata contradiction: different standard_version values across disclosures: {sorted(versions)}")

# 6. report_url -> local file
for name, d in disclosures.items():
    url = d.get("project", {}).get("report_url", "")
    m = re.match(r"https://andrewddw\.github\.io/quant-resilience/(.*)", url)
    if m:
        local = m.group(1)
        if not os.path.exists(local):
            problems.append(f"{name}: report_url points to missing local file {local}")

if problems:
    print(f"FAIL - {len(problems)} problem(s):")
    for p in problems:
        print(" -", p)
    sys.exit(1)
print("OK - all consistency checks passed")
sys.exit(0)