# Письмо команде Lighter (EN)

Канал: X DM @Lighter_xyz + email из docs/Contact. Отправлять из личного аккаунта.
Тон: исследователь, не обвинение. Мы даём им бесплатную публичную видимость их PQ-работы
и просим 5 ответов. Это win-win - поэтому письмо короткое.

---

**Subject:** Quantum readiness assessment of Lighter - 5 questions from an independent researcher

Hi Lighter team,

I'm an independent on-chain researcher working on cryptographic readiness assessments of
crypto protocols (project: Quant Resilience - open methodology, every claim linked to evidence).

I published a first-pass assessment of Lighter based entirely on public sources:
your Post-Quantum Roadmap post (Dec 3), your docs, L2Beat/PQ Tracker, and the lighter-go SDK history.
Short version: **you look like one of the few L2s with a real PQ plan and working multi-scheme
signature infrastructure** - the ECDSA/Schnorr API key transition and hash-based batch proofs are
genuine crypto agility signals. We flagged two components as your weakest links: governance multisigs
(classical ECDSA) and the Ethereum L1 dependency.

We'd rather publish incomplete-than-wrong, so before finalizing we'd appreciate your input on five points:

1. **leanSPHINCS API keys** (targeted end of Jan 2027): will there be a public spec or testnet
   before that date, or should we present the timeline as team-stated only?
2. **PQ governance multisigs**: any scheme selected yet, and can you share a target date?
3. **Calldata batches**: the L1 bridge contract currently accepts blob batches only - is the
   calldata-only path (avoiding EC commitments) planned for mainnet, and when?
4. **Operator EOAs**: three EOAs commit/verify batches - is there a plan for these keys,
   or is it out of current scope?
5. **L1 verifier independence**: are you considering a custom L1 verifier that supports
   PQ proofs independently of Ethereum's own migration timeline, so your security doesn't
   wait on L1's?

If you respond, we'll incorporate your answers and credit the team in the published profile.
If you'd like technical corrections to any component assessment, we follow responsible
disclosure - happy to review details privately first.

The full draft assessment is open and evidence-linked; nothing in it is based on private information.

Best regards,
Andrew
Quant Resilience - @AndrewD_0x - https://andrewddw.github.io/quant-resilience/

---

## Заметки для себя (не отправлять)

- Если ответят - обновить data.js (teamResponse), stage может вырасти только при E2/E-доках.
- Не обещать «поднимем оценку за ответ». Ответ = команда engaged, это уже ценно.
- Если проигнорируют - публичный пост выходит через неделю как есть, со статусом «no response».