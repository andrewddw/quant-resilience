# Quant Resilience - Roadmap

Trigger-based, not calendar-based. Dates below are pilot milestones, not promises.

## Where we are (Dec 2026)

- Methodology: CRS-Lite v0.1 published (4 checks, 4 stages, 3 evidence grades).
- Full RFC-001 draft available for comment.
- First three assessments live: Ethereum (2), Lighter (1), Aave (0).
- Direct channel opened with Lighter team; all 5 questions answered (Dec 24).
- Aave DAO contacted (forum + email).

## Phase 1 - Validation (Jan 2027)

Goal: prove the method survives contact with more project types.

- Jan 26: Glamsterdam mainnet - record what activates, update Ethereum profile.
- Late Jan: Lighter PQ testnet (team target) - first E-chain evidence for a
  project assessment; re-run C1/C4, publish updated profile.
- Aave: process forum/DAO response; if none in 2-3 weeks, publish "no response"
  status and move on without drama.
- Fourth assessment: a non-EVM project (suggested: a BLS-staking chain or a
  hash-signature L1). Purpose: test whether C1-C4 generalize beyond EVM.
- Keep a public changelog of every stage change with its evidence grade. The
  changelog IS the credibility of the standard.

## Phase 2 - Formalization (Q1-Q2 2027, trigger: 4-5 assessments done)

- RFC-002: data schema (the disclosure JSON already drafted), validator,
  scoring gates. Data first, then API.
- RFC-003: per-type checklists (EVM/L2, then L1-PoS, then wallets).
  Written from actual assessment templates, not from theory.
- Recruit one external cryptography reviewer for E3 on one assessment.
  Scope: review method + one profile. Paid or grant-funded; independence public.

## Phase 3 - Ecosystem (Q2+, trigger: inbound demand)

- Migration Tracker as a product page (stage changes over time, alerting).
- First B2B conversation: funds want monitoring, not reports.
- Dispute process: how a project formally challenges an assessment.
  Design it before the first dispute, not after.

## Principles that must not change

1. Unknown = U. Never a score, never silence.
2. Stage changes only on evidence upgrades, never on promises or payments.
3. The weakest check defines the profile. No averaging away bad components.
4. Projects get review-before-publication of their own responses, never
   review-before-publication of the assessment itself.
5. No token. No paid ratings. No certification claims until a real
   independent review process exists.

## What would make us change the method

- Two independent assessments disagree on the same project's stages.
- A check consistently produces meaningless results for a project type.
- A cryptography reviewer identifies a structural flaw.
Any such event produces a public methodology note, versioned, with the old
assessments untouched (re-assessed only under the new version).