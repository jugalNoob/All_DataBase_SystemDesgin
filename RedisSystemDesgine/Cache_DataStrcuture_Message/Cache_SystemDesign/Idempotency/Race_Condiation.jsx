Race Condition Problem

Your simple code can still create duplicates if 
two requests arrive at exactly the same time.

Better:

const lock = await redis.set(
  `lock:${idempotencyKey}`,
  "processing",
  {
    NX: true,
    EX: 30
  }
);

if (!lock) {
  return res.status(409).json({
    message: "Request already processing"
  });
}

This uses:

NX = Only set if key doesn't exist

EX = Expire after 30 sec

Client
  ↓
Check Idempotency-Key
  ↓
Redis GET
  ↓
Hit? ── Yes ──► Return Cached Response
  ↓ No
Acquire Lock (SET NX)
  ↓
Execute Payment
  ↓
Store Response in Redis
  ↓
Release Lock
  ↓
Return Response

Interview Answer

Idempotency means:

Multiple identical requests should produce the same
 result and should not create duplicate side effects.

Common use cases:

Payments
Order creation
Ticket booking
Wallet recharge
Subscription purchase

Redis is commonly used to store the idempotency
 key and response so repeated requests can be served