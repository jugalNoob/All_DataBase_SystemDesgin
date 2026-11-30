23. Your AI Gateway project

For your AI Gateway + Semantic Cache, this is a very good example.

Imagine:

User
 |
 | "Explain Redis Cluster"
 ↓
API
 |
 ↓
Redis
 |
 ├── exact cache
 |
 └── semantic cache

Suppose you cache:

question:abc
embedding:abc
response:abc

You could use:

maxmemory 500mb
maxmemory-policy allkeys-lru

and give cache entries TTL:

await redis.set(
  `question:${sessionId}:${question}`,
  response,
  {
    EX: 3600
  }
);

Now:

TTL
 ↓
Remove old cache after 1 hour

LRU
 ↓
If Redis becomes full, remove less recently used cache

That's a very practical production design.

24. Your API caching project

Suppose:

GET /users

You cache:

users:page:1
users:page:2
users:page:3

Configuration:

maxmemory 256mb
maxmemory-policy allkeys-lru

Flow:

GET /users?page=1
       |
       v
Redis
       |
     HIT
       |
       v
    Response

If memory becomes full:

Redis full
   |
   ↓
LRU
   |
   ↓
Remove rarely recently-used cache

This is usually a good fit.

25. E-commerce example: LFU

Suppose you build Amazon-like product caching.

Product
Accesses

iPhone        1,000,000
AirPods         800,000
MacBook         500,000
Old charger          5

Use:

maxmemory-policy allkeys-lfu

Then popular products are more likely to remain cached.

Architecture:

                 Product API
                      |
                      v
                    Redis
                      |
          ┌───────────┼───────────┐
          ↓           ↓           ↓
       iPhone      AirPods     MacBook
       popular     popular     popular
26. OTP example — TTL, not LRU/LFU

OTP should expire after a short time.

await redis.set(
  `otp:${phone}`,
  otp,
  {
    EX: 300
  }
);

Meaning:

OTP
 |
 +--- 5 minutes
 |
 ↓
DELETE

You don't really care whether the OTP was accessed 2 times or 10 times.

The business rule is:

OTP is valid for 5 minutes.

Therefore TTL is the important mechanism.

27. Session example

You could have:

await redis.set(
  `session:${sessionId}`,
  userId,
  {
    EX: 1800
  }
);

30 minutes:

Session created
      ↓
30 minutes
      ↓
Expired

Again, TTL is important.

28. Rate limiting example

Suppose:

100 requests / minute

You can use:

rate:user:101

and an expiry window.

Conceptually:

await redis.incr(`rate:${userId}`);

await redis.expire(
  `rate:${userId}`,
  60
);

After 60 seconds:

rate:user:101
      ↓
expires

For production rate limiting, you would usually use an atomic Lua script or another atomic approach so the increment/expiry logic can't race.

29. Distributed lock — TTL

Example:

lock:payment:123
await redis.set(
  "lock:payment:123",
  requestId,
  {
    NX: true,
    EX: 10
  }
);

Meaning:

NX
 ↓
Only create if it doesn't exist

EX 10
 ↓
Automatically expire after 10 seconds

TTL is critical here because otherwise a crashed server could leave a lock forever.

30. The easiest way to remember

Think about four questions:

FIFO

Who came first?

A → B → C
↑
remove A
LRU

Who hasn't been used recently?

A = recently used
B = recently used
C = old

remove C
LFU

Who is used the least?

A = 1000 uses
B = 500 uses
C = 2 uses

remove C
TTL

Who has expired?

A → 10 sec
B → 100 sec

10 sec finished → A expires
31. One very important correction

Don't say:

"TTL is an eviction algorithm."

More accurately:

Expiration
   ↓
TTL

while:

Memory becomes full
       ↓
Eviction policy
       ↓
LRU / LFU / random / TTL-based policy

Redis can combine key expiration with a maxmemory eviction policy.

32. What I recommend you learn for interviews

For your backend/system-design path, prioritize:

1. TTL
     ↓
2. LRU
     ↓
3. LFU
     ↓
4. Redis maxmemory
     ↓
5. allkeys-lru
     ↓
6. allkeys-lfu
     ↓
7. volatile-lru
     ↓
8. volatile-ttl

And remember this interview answer:

LRU removes keys that haven't been used recently, LFU removes keys that are used least frequently, FIFO removes the oldest inserted item conceptually, and TTL removes data after a specified time. In Redis, LRU/LFU are commonly configured as maxmemory eviction policies, while TTL is set per key for expiration.