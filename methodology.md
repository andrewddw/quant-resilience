# Quant Resilience - CRS-Lite v0.1 (simplified methodology)

> This is the minimal launch version. The full RFC-001 (13 sections) is kept as
> the roadmap; CRS-Lite contains only what the first assessments and the public
> MVP need. Everything cut is listed below under "Deferred".

## The idea in 30 seconds

We do not evaluate "how scary quantum computers are". We evaluate **exactly what
depends on vulnerable cryptography in a project, and whether a replacement plan
is proven**. A project's score = the minimum across 4 checks. Unknown = U, never
a good score.

## 4 checks

| # | Check | Question |
|---|-------|----------|
| C1 | User signatures | Which signatures do users rely on? Are public keys exposed on-chain? Is there a PQ path for users? |
| C2 | Admin keys & governance | Multisig / upgrade / admin roles - what cryptography? Can a legacy path bypass the protection? |
| C3 | Dependencies (bridges, L1, oracles) | What third-party cryptography does fund withdrawal depend on? Is there a confirmed provider plan? |
| C4 | Migration plan (crypto agility) | Is there a technical plan to replace algorithms, with tests and owners? Or just a tweet? |

## 4 readiness stages

| Stage | Name | What must be TRUE |
|-------|------|-------------------|
| 0 | Unknown / none | No information, or nothing done |
| 1 | Inventoried | Inventory exists: which keys/signatures are used where, what is exposed on-chain |
| 2 | Planned | A technical migration plan exists (not a tweet), with owners and dependencies |
| 3 | Deployed | New protection is actually running on mainnet, confirmed on-chain |

**Project result = minimum stage across C1-C4.** One weak component drags the
whole profile down - that is a feature, not a bug.

## 3 evidence grades

| Grade | What counts |
|-------|-------------|
| E-claim | Team statement, tweet, roadmap |
| E-doc | Official documentation, specification, source code |
| E-chain | On-chain evidence: transaction, contract state, deployed verifier |

MVP rule: **stage 3 requires at least one E-chain source.** Stages 1-2 may rest
on E-doc/E-claim, but every fact must carry a link.

## Data format (data.js)

Each project is an object in `data.js`. Fields: `id`, `project`, `type`, `network`,
`asOf`, `summary`, `checks[]` (C1-C4: stage, evidence, notes, sources[]),
`teamResponse`, `demo`. The site renders it with no build step.

## Deferred (not in MVP)

Cut deliberately from the full RFC-001, to be restored when a cryptography
reviewer and first clients exist:

- Separate Q / A / O profiles -> one aggregate stage in MVP.
- Levels 4-5, criticality C1-C3, threat scenarios Q1-Q3/A1-A2 -> one stage 0-3.
- E3 (independent cryptography review) -> when a reviewer is found.
- Coverage/adoption metrics -> computed manually in report text.
- Threat Register (T0-TU) -> separate page later.
- JSON Schema, API, validator -> RFC-002+.

## Honesty rule

No certificates, no "quantum-safe" badges. Only: what was checked, what confirms
it, what remains unknown. U is a normal, publishable answer.