# Ответ команде Lighter (EN)

Контекст: Twixy ответил на все 5 вопросов 24 дек через специальный канал.
Тон: тёплый, с уважением к ранней поддержке, но методология сохраняется - ответ из
приватного канала остаётся E-claim, stage не поднимаем до публичного подтверждения.

---

Twixy,

Thank you - this is exactly the kind of substance that makes these conversations
worth having. I have been following Lighter since the early beta days, and this
is the first time I have seen a team answer independent crypto questions with
specifics instead of marketing. It is appreciated.

Confirming I reflect your answers accurately in the public profile:

1. PQ API key signatures: public testnet first, so people can play with them;
   production rollout targeted late Jan / early Feb.
2. Governance and batch commit/verification signatures guarded by an
   Ethereum-hosted leanSPHINCS verifier (or something very similar) - January,
   ahead of hash-based L2 signatures.
3. Calldata mode: technically instant, kept as a cost-driven fallback with no
   urgency; blob economics win under normal conditions.
4. (covered by 2)
5. On-chain final proof verification: working prototype at ~6M gas; the
   realistic path is periodically verifying aggregated proofs - "post-quantum
   finality" - longer-term, not in immediate plans.

Two small clarifications, whenever convenient:

- For #2, is the mechanism a Safe-style contract that validates leanSPHINCS
  signatures on-chain (i.e., the multisig's effective keys become PQ-verified)?
  If so it is a headline detail and I want to state it precisely.
- Is the lean-sphincs-specs contract you linked the intended one, or are you
  tracking a custom fork?

What happens on my side: when the testnet goes live, I run the formal
re-assessment and publish with your answers credited and linked. If anything in
the draft reads wrong, you see it before publication - responsible disclosure as
always.

One observation from the sidelines on #5: periodically verifying N aggregated
final proofs to create post-quantum finality is a genuinely interesting
deployment pattern for exchange L2s. If you ever write it up, the Ethereum PQ
community would likely care. Happy to review a draft if useful.

Regardless - thank you. Good to see the ecosystem moving on this.

Andrew (@AndrewD_0x)

---

## Заметки для себя

- Их ответы переводят C1/C4 из "неопределённо" в "есть план с датами от команды
  в приватном канале". Публичный stage НЕ поднимаем: приватный канал = E-claim.
  Поднимем после testnet (E-chain) или публичного спека.
- Ответ #3 честный и полезный для репутации проекта: они не делают вид, что
  calldata = решение. KZG-блобы остаются - это зафиксировать в C3 как
  осознанное решение, а не упущение.
- Ответ #5 ("post-quantum finality") - их собственная архитектурная идея.
  Не присваивать; если напишут - репост с комментарием = лучшие отношения.
- Следующая проверка: конец января (их же цель по testnet). Календарь уже стоит
  на 31 янв 2027.
- Отношения: он дорожит каналом - не давить, не требовать. Тон партнёра.