# Quant Resilience

Independent cryptographic readiness profiles for crypto projects.
Methodology: [CRS-Lite v0.1](methodology.md) - simplified starting version.
Full methodology (roadmap): [docs/RFC-001-v0.1-full.md](docs/RFC-001-v0.1-full.md).

## How it works

1. Fill in [assessment-template.md](assessment-template.md): 4 checks per project.
2. Create `examples/<id>-disclosure.json` following [docs/specs/CRS-Schema-v0.1.json](docs/specs/CRS-Schema-v0.1.json), then validate:
   `python3 tools/validator.py docs/specs/CRS-Schema-v0.1.json examples/<id>-disclosure.json`
3. Register the project in [projects.json](projects.json).
4. Local preview: `python3 -m http.server` in this folder, then open http://localhost:8000
   (the site fetches JSON, so file:// will not work locally; GitHub Pages serves it fine).

No build step, no framework. Data lives in per-project disclosure JSON files -
the same format projects can publish on their own sites (that is the standard).

## Publishing

Simplest path - GitHub Pages: push this folder to a repository, enable Pages,
and the site is live. Later the data can move to JSON behind an API - that is
RFC-002 territory.

## Honesty rules

- A project's score = minimum across the 4 checks; one weak component pulls everything down.
- Unknowns are published as U, never as a score.
- Stage 3 ("Deployed") is impossible without on-chain evidence.
- No certificates, no "quantum-resistant" checkmarks.

## Scheduled re-checks

- [outreach.ics](outreach.ics) - import into your calendar (double-click):
  - Jan 17, 2027: Starknet check (proposed L1 public testnet, team target mid-Jan)
  - Jan 31, 2027: Lighter check (team target: leanSPHINCS by end of January)
  - Mar 18, 2027: Aave reassessment (90 days from the 2026-12-18 baseline)
- Early reassessment on trigger: public PQ inventory, key architecture change, V4 launch, Arc decision.

## What's next (trigger-based, not calendar-based)

- An external cryptography reviewer joins -> add E3 and split profiles into Q/A/O.
- First B2B clients appear -> formalize JSON Schema and API.
- The full RFC-001 stays the roadmap; nothing was discarded.
## Development

- [ROADMAP.md](ROADMAP.md) - phases, triggers and principles that must not change.

## Integrity

After any external edit (another model or tool), run:

```bash
python3 tools/check_consistency.py
```

It checks EOF artifacts, JSON validity, schema compliance, projects.json references,
domain coverage (C1-C4), evidence rules (stage >= 1 needs doc/chain evidence) and
report_url targets. Exit 0 = clean.
