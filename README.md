# Quant Resilience

Independent cryptographic readiness profiles for crypto projects.
Methodology: [CRS-Lite v0.1](methodology.md) - simplified starting version.
Full methodology (roadmap): [docs/RFC-001-v0.1-full.md](docs/RFC-001-v0.1-full.md).

## How it works

1. Fill in [assessment-template.md](assessment-template.md): 4 checks per project.
2. Add the project object to [data.js](data.js).
3. Open [index.html](index.html) in a browser - the profile renders immediately.

No build step, no framework, no server. This is deliberate: the MVP must be
updatable in minutes, not blocked on hiring a developer.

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
  - Jan 31, 2027: Lighter check (team target: leanSPHINCS by end of January)
  - Mar 18, 2027: Aave reassessment (90 days from the 2026-12-18 baseline)
- Early reassessment on trigger: public PQ inventory, key architecture change, V4 launch, Arc decision.

## What's next (trigger-based, not calendar-based)

- An external cryptography reviewer joins -> add E3 and split profiles into Q/A/O.
- First B2B clients appear -> formalize JSON Schema and API.
- The full RFC-001 stays the roadmap; nothing was discarded.
## Development

- [ROADMAP.md](ROADMAP.md) - phases, triggers and principles that must not change.
