# Quant Resilience - Disclosure Standard v0.1 (CRS-Lite)

> This document defines the **standard for cryptographic resilience disclosure**. 
> Instead of a top-down "certification," this is a bottom-up transparency infrastructure. 
> Projects disclose their posture via a machine-readable file (CRS-Disclosure JSON), 
> and the infrastructure provides the means to verify, visualize, and compare these disclosures.

## The Disclosure Philosophy

The goal is not to issue "quantum-safe" stamps, but to create a **defensible, verifiable transparency layer**. 

We shift from "We assess the project" $\rightarrow$ "The project discloses its posture according to a standard, and we provide the infrastructure to verify the evidence."

**Core Principle:** A claim without a link to evidence (code, doc, or on-chain state) is treated as `Unknown (U)`. Transparency is the primary value; the "score" is a secondary derivation of the disclosed facts.

## Disclosure Domains (The 4 Pillars)

Projects must disclose their status across these four domains. A project's overall readiness is determined by the minimum stage across these pillars (the "weakest link" principle).

| ID | Domain | Disclosure Requirement |
|---|---|---|
| C1 | **User Signatures** | Which signatures do users rely on? Are public keys exposed on-chain? What is the proven path to Post-Quantum (PQ) signatures for users? |
| C2 | **Admin & Governance** | Cryptography of multisigs, upgrade roles, and admin keys. Can a legacy/classical path bypass the intended protection? |
| C3 | **Critical Dependencies** | Cryptography of third-party dependencies (L1, bridges, oracles, DA). Is there a confirmed provider migration plan? |
| C4 | **Migration Agility** | The technical plan to replace algorithms. Is there a spec, tests, and owners? Or just a public announcement? |

## Readiness Stages

The readiness of each domain is mapped to one of these stages. These are cumulative.

| Stage | Name | Disclosure Requirement |
|-------|------|------------------------|
| 0 | **None** | No action taken; no plan exists. |
| 1 | **Inventoried** | Full inventory of used primitives and exposure points is disclosed and verified. |
| 2 | **Planned** | A technical migration plan exists (spec, timeline, owners) and is publicly disclosed. |
| 3 | **Deployed** | The PQ-protection is active in production (mainnet), with on-chain evidence provided. |

*Note: Stages 4-5 (Resilient/Complete) are defined in the full RFC-001 and will be integrated into the standard as the ecosystem matures.*

## Evidence Grades

To prevent "empty claims," every disclosed stage must be backed by an evidence grade.

| Grade | Definition | Example |
|-------|-------------|---------|
| **Claim** | Unverified statement | Tweet, blog post, roadmap announcement. |
| **Doc** | Official technical record | Specification, GitHub issue, official documentation. |
| **Chain** | Verifiable state | Transaction hash, contract code, deployed verifier on-chain. |

**The "Chain" Requirement:** To claim Stage 3 (Deployed), a project **must** provide at least one `Chain` evidence source.

## Technical Implementation: The CRS-Disclosure Format

The project moves away from internal `data.js` arrays to a formal, machine-readable specification.

1. **The Schema:** `CRS-Schema-v0.1.json` defines the mandatory structure of the disclosure.
2. **The Disclosure File:** Projects maintain a `quantum-readiness.json` (or similar) file.
3. **The Infrastructure:** The Quant Resilience platform loads these files, validates them against the schema, and renders the transparency report.

This approach allows the standard to be adopted by other tools, auditors, and investors independently of the main platform.

## Honesty & Non-Certification

- **No Badges:** We do not provide "Quantum-Safe" badges.
- **U is OK:** "Unknown" (U) is a valid and honest answer when evidence is missing.
- **No Certification Risk:** By focusing on *disclosure* rather than *certification*, the infrastructure avoids the reputational risk of "certifying" a system that is later broken. The responsibility for the accuracy of the disclosure lies with the project; the infrastructure's role is to verify the evidence.
<EOF>
