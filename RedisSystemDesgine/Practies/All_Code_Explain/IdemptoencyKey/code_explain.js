Duplicate protection / idempotency

You want the same operation to produce the same key:

const key = `create-user:${email}`;
First request  → create-user:jugal@gmail.com
Second request → create-user:jugal@gmail.com
                         ↑
                    SAME KEY

Then:

NX

can recognize:

"This operation is already running/was recently processed."

Easy rule
Cache:
different data → different keys

NX/idempotency:
same operation → same key

And a static key like "user" is usually bad for per-user caching because everybody shares the same Redis entry.



Yes. Let's connect idempotency directly to what you just learned with Redis NX + EX.

1. What is idempotency?

Simple meaning:

If the same request comes multiple times, the server should process it only once.

Example:

You click:

Create Payment ₹500

Your internet is slow, so you click again.

Without idempotency:

Request 1 → Payment created ✅
Request 2 → Payment created ✅

You could accidentally pay twice.

With idempotency:

Request 1 → Payment created ✅
Request 2 → Same request → ❌ don't create again
2. Client sends an idempotency key

Usually the client creates a unique key:

Idempotency-Key: abc-123

The important thing is:

Retry of the same request uses the SAME key.

First request:
Idempotency-Key: abc-123

Retry:
Idempotency-Key: abc-123
3. Redis checks the key

Backend:

import Redis from "ioredis";

const redis = new Redis();

async function createPayment(req, res) {

  const idempotencyKey = req.headers["idempotency-key"];

  if (!idempotencyKey) {
    return res.status(400).json({
      message: "Idempotency-Key required"
    });
  }

  const key = `idempotency:${idempotencyKey}`;

  const result = await redis.set(
    key,
    "processing",
    "NX",
    "EX",
    60
  );

  if (result === null) {
    return res.status(409).json({
      message: "Request already processing"
    });
  }

  // Payment processing
  const payment = await Payment.create({
    amount: 500,
    userId: req.user.id
  });

  return res.json({
    success: true,
    payment
  });
}
4. What happens step-by-step?
First request

Client:

POST /payment

Idempotency-Key: abc-123

Backend creates:

idempotency:abc-123

Redis:

idempotency:abc-123
        ↓
    processing
        ↓
      TTL 60

NX sees the key doesn't exist:

NX → ✅ allowed

Then payment is created.

MongoDB
   ↓
Payment created
5. User sends the same request again

Because it is a retry, the client sends:

Idempotency-Key: abc-123

Backend creates the same Redis key:

id="idempotency:abc-123"

Redis says:

Does idempotency:abc-123 exist?

YES
 ↓
NX
 ↓
❌ Don't create

result becomes:

null

So:

if (result === null) {
  return res.status(409).json({
    message: "Request already processing"
  });
}

The second request doesn't create another payment.

6. Why NX is important

Without NX:

await redis.set(
  key,
  "processing",
  "EX",
  60
);

Every request can overwrite the key:

Request 1 → SET ✅
Request 2 → SET ✅
Request 3 → SET ✅

With NX:

await redis.set(
  key,
  "processing",
  "NX",
  "EX",
  60
);

you get:

Request 1 → key doesn't exist → ✅
Request 2 → key exists → ❌
Request 3 → key exists → ❌

That's the basic idempotency mechanism.

7. Why EX 60?

Imagine the request crashes:

Request
 ↓
Redis key created
 ↓
Application crashes 💥

If there were no expiration:

idempotency:abc-123

could remain forever.

Then the user could never retry.

With:

"EX", 60

Redis automatically removes it after 60 seconds.

0 sec   → key exists
30 sec  → key exists
60 sec  → key deleted
61 sec  → new request can create key
8. Production idempotency is usually better than this

The simple example above says:

First request → processing
Second request → 409

But there's a better approach.

Suppose the first request successfully creates:

Payment #123

Then the user retries with the same key.

Instead of returning:

Request already processing

you can return the same result:

{
  "success": true,
  "paymentId": "123"
}

So Redis can store the completed response:

idempotency:abc-123
        ↓
{
   status: 200,
   body: {
      paymentId: "123"
   }
}

Then:

First request
     ↓
Process payment
     ↓
Save result in Redis
     ↓
Response


Same request again
     ↓
Redis finds result
     ↓
Return SAME result
     ↓
Don't create payment again

That's the more complete idempotency-key pattern.

The most important idea

Remember this:

Idempotency-Key
       ↓
Same request = Same key
       ↓
Redis NX
       ↓
First request → allowed
Retry         → blocked/replay result

And:

NX = prevent duplicate processing
EX = automatically remove the protection after some time

For payments, orders, account creation, password-reset actions, etc., this pattern is especially useful because a network retry should not accidentally perform the operation twice.