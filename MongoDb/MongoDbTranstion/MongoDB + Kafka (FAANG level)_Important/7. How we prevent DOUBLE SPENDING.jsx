🔐 7. How we prevent DOUBLE SPENDING

This is critical interview question.

We use:

✔ 1. Atomic MongoDB update
balance >= amount condition check

✔ 2. Idempotency key
transactionId = unique


If request repeats → ignore

✔ 3. Kafka at-least-once + deduplication

Consumer logic:

if (transaction already processed) return;
