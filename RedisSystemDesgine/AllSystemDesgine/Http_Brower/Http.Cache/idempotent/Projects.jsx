🎯 Where do we USE idempotency?
🔹 1️⃣ Payment APIs

Avoid double payment

Idempotency-Key: pay_123


Retry → no extra charge.

🔹 2️⃣ Network retries

If request fails and client retries:

Idempotent API = safe

Non-idempotent = dangerous

🔹 3️⃣ Distributed systems

Messages may be sent more than once.

Idempotency prevents:

Duplicate orders

Double emails

Multiple DB writes

🧠 Interview One-Line Answer

Idempotent means multiple identical requests produce the same result as a single request. GET, PUT, DELETE are idempotent, while POST is not because it creates new resources each time.

⚠️ Important Interview Tip

You CAN make POST idempotent using:

Idempotency keys

Unique constraints

Request deduplication

If you want next 👇

Idempotency key implementation in Node.js

Idempotent vs safe methods

Real interview trick questions on idempotency

Just say it 😄