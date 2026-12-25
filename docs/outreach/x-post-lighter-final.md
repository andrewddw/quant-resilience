# Тред в X - Lighter (EN), финальная ред. 24 декабря 2026

Условия публикации:
- Твит 6 (ответ команды) публикуется ТОЛЬКО после того, как Twixy подтвердит, что
  может быть опубликован приватный ответ. Если не подтвердит - убрать твит 6,
  тред работает и без него.
- Приложить: assets/lighter-thread-header.png (к твиту 1 - вердикт-карточка Lighter)
  и assets/tweet1-profiles.png (к твиту 2 - сравнение трёх проектов).
- Отправлять с личного @AndrewD_0x; в финальном твите - фолловь @quantresilienc.

---

## Tweet 1 (hook)

Lighter asked to see their answers reflected before publication.

So here's the first full assessment of a project that engaged with the process:
@Lighter_xyz, a zkRollup perp DEX settling on Ethereum.

Verdict first: Stage 1 of 4. Better than most. Here's the breakdown 🧵

## Tweet 2 (метод + картинка)

The method is deliberately boring:

4 checks - user signatures, admin keys, dependencies, migration plan.
A project's score = its WEAKEST check.
Every claim links to evidence. Unknowns are published as U, never as a score.

No 0-100 rating. No certificate. Just: what is checked, what confirms it,
what remains unknown.

## Tweet 3 (результат Lighter)

Lighter results - weakest link: governance.

• C1 User signatures: 2/4 - ECDSA today, but a real PQ plan exists
• C2 Admin keys: 1/4 - governance multisigs on classical ECDSA
• C3 Dependencies: 1/4 - Ethereum L1 (ECDSA, BLS, KZG), not in their control
• C4 Migration plan: 2/4 - dated roadmap, no public spec yet

Full profile with all sources linked: https://andrewddw.github.io/quant-resilience/

## Tweet 4 (что действительно хорошо)

Credit where due - two things are better than their rating suggests:

• Batch proofs are ALREADY hash-based (Plonky2/Poseidon2/FRI).
  Quantum-resistant by construction, in production today.
• Multi-scheme signatures run side by side (Schnorr + ECDSA), one being
  deprecated. The migration mechanism exists.

That is real crypto agility, not a tweet. Rare.

## Tweet 5 (слабое звено)

But the weak-link rule says: a project is only as strong as its weakest check.

A 3/5 and 4/7 multisig on ECDSA can upgrade every contract in the protocol.
A threshold complicates an attack - it does not fix a vulnerable curve.

This is not a criticism of Lighter. It is the same for almost everyone
who has not started yet.

## Tweet 6 (ответ команды) - ПОСЛЕ разрешения Twixy

Since Dec 3, the team answered all 5 of my questions privately. Selected specifics:

• PQ API-key signatures: public testnet first, production late Jan/early Feb
• Governance + batch signatures: guarded by an Ethereum-hosted leanSPHINCS
  verifier - January
• Calldata mode: "technically instant, cost-infeasible" - honest, with numbers
• Their idea for on-chain PQ finality via aggregated proofs: worth a write-up

A team that answers with specifics instead of marketing deserves the exposure.

## Tweet 7 (итог + призыв)

What happens next:

When Lighter's testnet goes live (target: late Jan), the assessment gets
re-run with on-chain evidence. Stage changes only on evidence, never on promises.

Same framework for Aave next, then whatever you suggest.

If you run a protocol and want your team's answers reflected before
publication - DM me. Follow @quantresilienc.

---

## Заметки для себя

- Твит 6 = приватный канал. Без явного OK Twixy не публиковать. Если OK -
  можно цитировать его формулировки дословно (сказал "cost-infeasible" и т.п.).
- Твит 5 заранее снимает обвинительный тон: "то же почти у всех".
- Ссылка на сайт ведёт на живую страницу с тремя профилями - Lighter там
  первый не-демо профиль по алфавиту? Нет: порядок в data.js - demo, lighter,
  aave, ethereum. Норм.
- Если Twixy ответит ПУБЛИЧНО на что-то - репост его поста в твит 6 =
  лучшие отношения и охват.
- Тайминг: лучше в день поста про Ethereum или на следующий день, чтобы
  два треда усиливали друг друга. Не в один час - разнести.
- Хэштеги не ставить. Теги: @Lighter_xyz, @ethereum.