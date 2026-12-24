# Тред в X - Ethereum (EN), ред. 24 декабря 2026

Статус на момент написания: решение ACDC 22.12 (PQ Gasper vs PQ Orbit) на pq.ethereum.org
всё ещё не зафиксировано ("Neither is chosen yet"). Тред НЕ должен утверждать, что выбор
сделан. Если к моменту публикации решение появится - добавить строку в твит 2 (см. заметки).

Публикация: сейчас или в ближайшие дни. Свежесть декабря (PQAI #2, Glamsterdam date) ещё в памети.
Приложить: скриншот карточки Ethereum с сайта + скриншот pq.ethereum.org/plan + скриншот девнет-эксплорера.

---

## Tweet 1 (hook)

Quantum FUD is everywhere. Actual migration plans are read by almost nobody.

I checked Ethereum's. It's the most advanced PQ roadmap in crypto - dated forks, live devnets, public code.

Here's what "doing it right" looks like, layer by layer 🧵

## Tweet 2 (факты - это уже происходит)

This isn't a whitepaper. It's a running process:

• Glamsterdam activated on Hoodi testnet Dec 15, mainnet Jan 26
• Devnets with hash-based signatures are LIVE: leanSPHINCS user txs, leanXMSS validators
• One test ran 65,536 validators signing XMSS instead of BLS
• EF made PQ its first priority; target moved twice: 2029 -> 2028 -> H1 2027

## Tweet 3 (что именно мигрирует)

Three layers move off elliptic curves:

• Users: ECDSA -> leanSPHINCS (hash-based), migrated via Frame transactions (EIP-8141)
• Validators: BLS12-381 -> leanXMSS, registration via EIP-8483
• Data: KZG commitments -> hash-based + STARKs

Even the hash was chosen and published: Keccak-256, one permutation for everything.

## Tweet 4 (честность: цена перехода)

And here's what I respect: they publish the costs too.

• Attester slashing paused from Glamsterdam until Izar (EIP-8560)
• Validators who don't register PQ keys get exited at Izar - not opt-in
• 0x00 withdrawal credentials retired; un-migrated stake fate still open

A migration that hides its tradeoffs is marketing. This one has a public decision log.

## Tweet 5 (поворот: а теперь про остальных)

Now apply the weak-link rule to everyone else.

Effective readiness of any L2/DeFi = Ethereum's readiness + your own work.

Ethereum fixes user signatures in H1 2027. It does NOT fix:

• governance multisigs
• bridge operator keys
• oracle keys

Those stay on YOUR roadmap. The template is public. There are no excuses left.

## Tweet 6 (итог + метод)

This is why I track all of it at Quant Resilience.

4 checks per project: user signatures, admin keys, dependencies, migration plan. Every claim evidence-linked. Unknowns published as U, never as a score.

Three profiles live: Ethereum, Lighter, Aave.

Same framework for your protocol. DMs open.

Follow @quantresilienc for new assessments.

---

## Заметки для себя

- Твит 4 - новый и самый сильный: публичная цена перехода (slashing pause, exits,退役 credentials).
  Это отличает нас от трекеров, которые меряют баллы: мы показываем структуру решений.
- Формула из тведа 5 («effective readiness = L1 readiness + your own work») - концептуальный
  вклад, наш дифференциатор от QRI/PQBeat.
- Если до публикации ACDC зафиксирует выбор (PQ Orbit / PQ Gasper): добавить в твит 2 строку
  «Dec 22: the consensus path is chosen - <X>». Следить: pq.ethereum.org/plan и forkcast ACDC.
- Чек перед отправкой: дата Glamsterdam (26.01.2027) не сдвинулась? Изображения актуальны?
- ВАЖНО про цифры валидаторов: 65,536 - это pq-devnet-2/3/4 (Woof-агрегация, дек 8-12).
  orb-devnet-0 (PQ Orbit path) на 24 дек: ~45,116 активных валидаторов, 14.1M testnet ETH,
  genesis 17 дек. В твите 2 цифра 65,536 корректна (со ссылкой на updates), но картинка
  assets/tweet2-devnet.png показывает orb-devnet-0 - приложить к твиту 2 и не путать девнеты.
- Картинка tweet2-devnet.png: реальные данные, снятые 24 дек. Перед публикацией можно
  regenerate, если числа сильно вырастут (генератор - PIL-скрипт, попроси меня).
- Сайт live: https://andrewddw.github.io/quant-resilience/ - вставить в твит 6. Свой домен - позже.
- Слово «退役» в заметках = retired; в самом треде не использовать.