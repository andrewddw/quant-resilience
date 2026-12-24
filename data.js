// ============================================================
// Quant Resilience - assessments data
// To add a project: copy the object below and fill in the fields.
// Rules: stage 3 requires at least one source with grade "chain".
// Unknown = stage null (rendered as U), not 0.
// ============================================================

const CRS_META = {
  methodology: "CRS-Lite v0.1",
  updated: "2026-12-19",
};

const ASSESSMENTS = [
  {
    id: "demo-defi",
    project: "Example DeFi Protocol",
    type: "DeFi (EVM)",
    network: "Ethereum",
    asOf: "2026-12-11",
    demo: true,
    summary:
      "Fictional demonstration profile showing the format. Not a rating of any real project.",
    checks: [
      {
        id: "C1",
        label: "User signatures",
        stage: 1,
        evidence: "doc",
        notes: "Plain EOAs on ECDSA/secp256k1; public keys exposed on first spend. No PQ path for users.",
        sources: [
          { grade: "doc", url: "https://example.com/docs", note: "official documentation" },
        ],
      },
      {
        id: "C2",
        label: "Admin keys & governance",
        stage: 1,
        evidence: "chain",
        notes: "Upgrade authority held by a 3/5 multisig; classical cryptography, no PQ plan.",
        sources: [
          { grade: "chain", url: "https://etherscan.io/address/0x0000000000000000000000000000000000000000", note: "multisig address" },
        ],
      },
      {
        id: "C3",
        label: "Dependencies (bridges, L1)",
        stage: null,
        evidence: "claim",
        notes: "Bridge configuration not verified - U.",
        sources: [],
      },
      {
        id: "C4",
        label: "Migration plan",
        stage: 0,
        evidence: "claim",
        notes: "Only a 'we are quantum ready' tweet published. No technical plan.",
        sources: [
          { grade: "claim", url: "https://x.com/example", note: "team statement" },
        ],
      },
    ],
    teamResponse: null,
  },
  {
    id: "lighter",
    project: "Lighter",
    type: "ZK Rollup perp DEX (Lighter Core + EVM sidecar)",
    network: "Ethereum L2",
    asOf: "2026-12-18",
    demo: false,
    report: "docs/assessments/lighter-2026-12-18.md",
    summary:
      "One of the first exchange L2s to publish a concrete PQ roadmap (3 Dec 2026). Hash-based batch proofs are the strongest component; governance multisigs and L1 dependencies remain classical. A plan, not yet a spec: no public PQ code as of this assessment.",
    checks: [
      {
        id: "C1",
        label: "User signatures",
        stage: 2,
        evidence: "doc",
        notes: "Master accounts owned by Ethereum L1 EOAs (secp256k1 ECDSA, pubkeys exposed after first spend). API keys signed with ECgFp5 Schnorr (being deprecated) or secp256k1 ECDSA (default for new keys since Dec 2026) — all elliptic-curve, quantum-vulnerable. Batch proofs are already hash-based (Plonky2/Poseidon2+FRI), PQ-resistant by construction. Team targets leanSPHINCS for API keys by end of Jan 2027 (no public spec/code).",
        sources: [
          { grade: "doc", url: "https://docs.lighter.xyz/developers/getting-started/core-concepts", note: "API keys: Schnorr or ECDSA" },
          { grade: "claim", url: "https://x.com/Lighter_xyz/status/2128639083140583875", note: "Post-Quantum Roadmap, 3 Dec 2026" },
          { grade: "chain", url: "https://github.com/elliottech/lighter-go/pull/107", note: "ECDSA API keys PR, 3 Dec 2026" },
        ],
      },
      {
        id: "C2",
        label: "Admin keys & governance",
        stage: 1,
        evidence: "chain",
        notes: "Lighter Multisig 2 (3/5 Safe) and Security Council (4/7 Safe) — both classical ECDSA; three operator EOAs commit/verify batches. UpgradeGatekeeper 21d delay is routinely fast-tracked by the security council. Team says PQ-multisig work started; no scheme or dates published.",
        sources: [
          { grade: "chain", url: "https://ethbeat.org/layer2s/projects/lighter", note: "governance addresses & roles" },
          { grade: "claim", url: "https://x.com/Lighter_xyz/status/2128639083140583875", note: "'working on post-quantum multisigs'" },
        ],
      },
      {
        id: "C3",
        label: "Dependencies (L1, proofs)",
        stage: 1,
        evidence: "chain",
        notes: "Settlement/DA on Ethereum L1: ECDSA user accounts, BLS12-381 validators, KZG blob commitments — all classical and outside project control. Ethereum currently verifies a pairing-based wrapper around Lighter's hash-based proofs; team plans direct on-chain verification of hash proofs and a calldata option (L1 contract accepts blobs only today).",
        sources: [
          { grade: "doc", url: "https://apidocs.lighter.xyz/docs/evm-technical-architecture", note: "batch lifecycle, verifier" },
          { grade: "chain", url: "https://pqtracker.xyz/chains/lighter/", note: "external tracker: signature inventory" },
        ],
      },
      {
        id: "C4",
        label: "Migration plan",
        stage: 2,
        evidence: "claim",
        notes: "Published roadmap (3 Dec 2026): hash-based batch proofs, leanSPHINCS for API keys (target end of Jan 2027), PQ governance multisigs, calldata option. Concrete scheme + one date, but no public spec, code or testnet; no dates for validator/operator wallets.",
        sources: [
          { grade: "claim", url: "https://x.com/Lighter_xyz/status/2128639083140583875", note: "official roadmap post" },
          { grade: "claim", url: "https://pqtracker.xyz/updates/lighter-pq-roadmap-2026-12-03/", note: "independent tracker: 'a plan, not yet a spec'" },
        ],
      },
    ],
    teamResponse: {
      date: "2026-12-24",
      channel: "private (Twixy), via early-supporter relationship",
      grade: "claim",
      summary: "All 5 questions answered. PQ API-key signatures: public testnet first, production late Jan/early Feb 2027. Governance + batch commit/verify signatures guarded by Ethereum-hosted leanSPHINCS verifier, January. Calldata mode: instant but cost-infeasible, kept as fallback. On-chain final proof verification prototyped at ~6M gas; realistic path is periodic verification of aggregated proofs ('post-quantum finality'), longer-term.",
      stageImpact: "none yet - private channel stays E-claim; re-assess at testnet launch (late Jan 2027)",
    },
  },
  {
    id: "aave",
    project: "Aave",
    type: "DeFi lending protocol (EVM, 19+ networks)",
    network: "Ethereum L1 (+ multichain)",
    asOf: "2026-12-18",
    demo: false,
    report: "docs/assessments/aave-2026-12-18.md",
    summary:
      "The largest lending protocol has zero project-published PQ work: no inventory, no threat model, no roadmap. All user ops and governance rely on exposed ECDSA keys. Strong classical security (345+ audit days for V4) provides no quantum assurance. Notable: V4 rollout window and Arc (PQ whitepaper) exploration are the opening to engage the DAO.",
    checks: [
      {
        id: "C1",
        label: "User signatures",
        stage: 0,
        evidence: "claim",
        notes: "Inherits Ethereum secp256k1 ECDSA for all user operations (supply/borrow/withdraw/repay/liquidate) across all EVM deployments. Pubkeys permanently exposed after first spend. No PQ or hybrid path for any user operation. Project has published no inventory; third-party inventories exist (QRI, StablePQC, PQBeat).",
        sources: [
          { grade: "claim", url: "https://qrindex.org/projects/aave", note: "QRI assessment, Jun 2026: ECC-only spend authorization" },
          { grade: "doc", url: "https://aave.com/docs", note: "standard EVM account model" },
        ],
      },
      {
        id: "C2",
        label: "Admin keys & governance",
        stage: 0,
        evidence: "chain",
        notes: "All governance multisigs are classical ECDSA with exposed pubkeys: Protocol Emergency Guardian 4/7, Governance Emergency Guardian 5/9, Risk Steward 1/1 (Chaos Labs), GHO Stewards 3/4, Rewards Multisig 3/4. May 2026 signer rotation kept the ECDSA architecture. DAO vote + timelock gives a theoretical contract-upgrade path, but the upgrade path itself is quantum-vulnerable.",
        sources: [
          { grade: "chain", url: "https://aave.com/docs/ecosystem/governance", note: "governance structure" },
          { grade: "chain", url: "https://governance.aave.com/t/aave-emergency-guardian-protocol-signer-rotation/24944", note: "May 2026 rotation, ECDSA retained" },
        ],
      },
      {
        id: "C3",
        label: "Dependencies (L1, oracles, bridges)",
        stage: 0,
        evidence: "claim",
        notes: "Settlement on Ethereum L1 (ECDSA users, EF PQ timeline ~2029 per third parties). Chainlink price feeds secured by ECDSA oracle operator keys: quantum-forged prices could trigger cascading liquidations. V4 Cross-Chain Liquidity Layer adds classical bridge dependencies; V1/V2/V3 coexist with active V2 markets and no deprecation plan. Exploring Circle Arc (PQ whitepaper, May 2026) - awareness signal, not protection.",
        sources: [
          { grade: "claim", url: "https://qrindex.org/projects/aave", note: "oracle and cross-chain cascade analysis" },
          { grade: "doc", url: "https://governance.aave.com/t/arfc-aave-risk-framework/25114", note: "Risk Framework ARFC: MPC multisig disclosure rules (operational, not PQ)" },
        ],
      },
      {
        id: "C4",
        label: "Migration plan",
        stage: 0,
        evidence: "claim",
        notes: "No public PQ inventory, threat model, roadmap or forum discussion as of this assessment. Comprehensive review of governance forum, docs and GitHub confirms zero quantum-migration planning (cross-checked against QRI Jun 2026).",
        sources: [
          { grade: "claim", url: "https://qrindex.org/projects/aave", note: "'no quantum migration roadmap exists'" },
          { grade: "claim", url: "https://governance.aave.com/", note: "forum search: no PQ threads found" },
        ],
      },
    ],
    teamResponse: null,
  },
  {
    id: "ethereum",
    project: "Ethereum",
    type: "L1, PoS (baseline anchor for all other assessments)",
    network: "Ethereum mainnet",
    asOf: "2026-12-19",
    demo: false,
    report: "docs/assessments/ethereum-2026-12-19.md",
    summary:
      "The reference case: EF runs a public, dated, code-level PQ plan (pq.ethereum.org, updated daily). Hash-based migration targets H1 2027; devnets with leanSPHINCS/XMSS signatures are live. Stage 3 awaits mainnet fork (Hegotá, target Q1 2027). Every other profile's effective readiness is bounded by this timeline.",
    checks: [
      {
        id: "C1",
        label: "User signatures",
        stage: 2,
        evidence: "chain",
        notes: "ECDSA/secp256k1 today. Migration designed: EIP-8141 frame transactions with leanSPHINCS, account migration EIP-7851/8151. Daisugi devnet live since 18 Nov 2026 testing quantum-safe user transactions. Target: Hegotá mainnet Q1 2027 (EF) / H1 2027 (Ethlabs).",
        sources: [
          { grade: "chain", url: "https://daisugi.fyi/", note: "live devnet: leanSPHINCS signatures" },
          { grade: "doc", url: "https://pq.ethereum.org/plan", note: "official plan, updated daily" },
        ],
      },
      {
        id: "C2",
        label: "Admin keys & governance",
        stage: 2,
        evidence: "chain",
        notes: "Validator keys: BLS12-381 today (pairing-based). Plan: leanXMSS hash-based keys, EIP-8483 registration, devnets running XMSS validators since 23 Nov. Consensus design open: PQ Gasper vs PQ Orbit, decision at ACDC 22 Dec 2026. No traditional multisig admin; EF/core-dev governance is informal.",
        sources: [
          { grade: "chain", url: "https://dora.orb-devnet-0.ethpandaops.io/", note: "live consensus devnet explorer" },
          { grade: "doc", url: "https://pq.ethereum.org/faq", note: "validator key migration, EIP-8483" },
        ],
      },
      {
        id: "C3",
        label: "Dependencies",
        stage: 2,
        evidence: "doc",
        notes: "Ethereum is the anchor itself: no external L1. Data layer: KZG (pairing) planned to move to hash-based commitments + STARKs. Open sequencing risk: two consensus paths not yet chosen; fork dates provisional.",
        sources: [
          { grade: "doc", url: "https://pq.ethereum.org/transition", note: "layer-by-layer transition map" },
        ],
      },
      {
        id: "C4",
        label: "Migration plan",
        stage: 2,
        evidence: "chain",
        notes: "Public dated plan with fork sequence (Hegotá Q1 2027 -> Izar Apr/Aug 2027 -> J*), live devnets with public explorers, public code (leanVM, consensus-specs v1.7.0). Dates already accelerated twice: Sep 2029 -> Dec 2028 (Devcon) -> H1 2027 (Dec 2026).",
        sources: [
          { grade: "chain", url: "https://pq.ethereum.org/updates", note: "decision log: ACDE #251, Glamsterdam date, devnet releases" },
          { grade: "chain", url: "https://github.com/leanEthereum/leanVM", note: "public aggregation code" },
        ],
      },
    ],
    teamResponse: null,
  },
];