# Письмо команде/DAO Aave (EN)

Каналы: email (через aave.com/contact или support) + X DM @AaveAave + идеально: тред на
governance.aave.com (их foro активен, а публичность forum-поста = бесплатный охват DAO).
Отправлять из личного аккаунта @AndrewD_0x.

---

**Subject:** Quantum readiness of Aave - 5 questions from an independent researcher

Hi Aave team / Aave DAO,

I'm an independent on-chain researcher (@AndrewD_0x) building Quant Resilience - open,
evidence-linked assessments of cryptographic readiness in crypto protocols.

I just completed a first-pass assessment of Aave based entirely on public sources:
your docs, governance forum (including the V4 security funding ARFC and the Risk Framework
ARFC), and third-party analyses (QRI, StablePQC, PQBeat).

Summary of what the public record shows: Aave's classical security program is exceptional
(345+ cumulative audit days for V4, formal verification, Sherlock contest). But there is no
published quantum position: no cryptographic inventory, no threat model, no migration
roadmap, and all governance multisigs (4/7 Protocol Emergency Guardian, 5/9 Governance
Emergency Guardian, 3/4 GHO Stewards, 1/1 Risk Steward) rely on ECDSA keys with permanently
exposed public keys.

I want to publish this as "no published position" rather than imply intent. Five questions,
any of which you can answer briefly or delegate:

1. Is there private work on a PQ cryptographic inventory or threat model? Would the DAO
   want it published as part of the V4 security program?
2. Governance multisigs: is post-quantum or hybrid-signature governance being considered,
   before or after any Ethereum-level PQ upgrade?
3. The Risk Framework ARFC discusses MPC multisigs with disclosure requirements. Has MPC
   been evaluated as a response to quantum key exposure, or only as an operational control?
4. V1/V2/V3 coexist with active V2 markets. Would quantum migration ever be a trigger for
   deprecating legacy versions?
5. I noticed Aave exploring Circle's Arc (their PQ whitepaper, May 2026). What is being
   evaluated there, and could it become a PQ pilot deployment?

If the DAO responds, your answers will be incorporated with attribution. If you prefer to
discuss privately first, I follow responsible disclosure.

For context: my methodology is open (4 checks, every claim evidence-linked, unknowns
published as U rather than scores). I'm happy to run the same framework for other protocols
the DAO considers important.

Best regards,
Andrew (@AndrewD_0x)
Quant Resilience

---

## Заметки для себя (не отправлять)

- Aave - DAO: ответ может прийти через недели, форум-тред публичен и создаёт социальное
  давление. Решение о публичном треде - за Андреем; если отправляем только email/DM, ждём
  10-14 дней, потом можно предложить «опубликую как no-response».
- Q5 про Arc - самый сильный вопрос: показывает, что мы читаем их форум глубже обычных
  трекеров.
- Если ответят публично на форуме - это лучший маркетинг для Quant Resilience: DAO,
  отвечающий независимому исследователю, выглядит открыто. Скриншот в тред.
- Пересмотр оценки запланирован на 18 марта 2027 (90 дней), триггеры: публичный PQ-инвентарь,
  смена архитектуры governance-ключей, запуск V4, решение по Arc.