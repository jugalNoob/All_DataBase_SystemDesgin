1. OTP example
await redis.set(
  `otp:${userId}`,
  otp,
  "NX",
  "EX",
  60
);

Meaning:

OTP doesn't exist
      ↓
create OTP for 60 seconds ✅

OTP already exists
      ↓
don't create another one ❌
2. Unique username
const created = await redis.set(
  `username:${username}`,
  userId,
  "NX"
);

If:

username:jugal ❌

doesn't exist:

username:jugal → user123 ✅

If someone tries again:

username:jugal → already exists ❌
3. Leader election

Suppose you have:

Server A
Server B
Server C

They all try:

await redis.set(
  "leader",
  serverId,
  "NX",
  "EX",
  10
);

Only one server successfully creates the key.

Server A ──┐
Server B ──┼──→ Redis SET NX → only one succeeds
Server C ──┘

The successful server becomes the temporary leader.

Important concept

NX itself is not an idempotency system or locking system.

It's a Redis command option that gives you:

"Create this key only if it doesn't already exist."

You can build different systems using that behavior.

For your projects, a strong progression would be:

1. Redis NX basics
       ↓
2. Idempotency
       ↓
3. Distributed locking
       ↓
4. Cache stampede prevention
       ↓
5. Leader election
       ↓
6. Job deduplication

That will give you good practical understanding of why SET NX is important in distributed systems.