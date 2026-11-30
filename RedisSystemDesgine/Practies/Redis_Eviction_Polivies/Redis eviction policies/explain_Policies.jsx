15. Redis eviction policies

This is where Redis becomes more practical.

You will commonly see:

noeviction
allkeys-lru
volatile-lru

allkeys-lfu
volatile-lfu

allkeys-random
volatile-random

volatile-ttl

Let's understand the important ones.

16. noeviction
maxmemory-policy noeviction

When Redis reaches memory limit:

Memory full
    ↓
Don't remove existing keys
    ↓
New write may fail

Good when:

You absolutely don't want Redis to silently remove data.

But not ideal for a normal cache.

17. allkeys-lru
maxmemory-policy allkeys-lru

Redis can evict:

ANY key

based on LRU.

Memory full
     ↓
Find least recently used key
     ↓
Delete it

Good general-purpose cache policy.

18. volatile-lru
maxmemory-policy volatile-lru

Only keys with TTL are eligible for LRU eviction.

Example:

user:101       no TTL
product:101    TTL
session:abc    TTL

If Redis is full:

user:101       ❌ protected from volatile-LRU
product:101    ✅ candidate
session:abc    ✅ candidate

This is useful when you have a mixture of persistent-ish keys and temporary cache keys.

19. allkeys-lfu
maxmemory-policy allkeys-lfu

Any key can be evicted based on frequency.

Example:

Product A → 1,000,000 accesses
Product B → 500,000 accesses
Product C → 5 accesses

Redis needs space:

Product C → likely eviction candidate
20. volatile-lfu

Only keys with TTL participate in LFU eviction.

user:101       no TTL → protected
product:101    TTL → candidate
product:102    TTL → candidate
21. volatile-ttl

This one is interesting.

Redis chooses among keys that have TTL, favoring keys with the shortest remaining TTL.

Imagine:

OTP A → 10 seconds
OTP B → 100 seconds
OTP C → 500 seconds

Redis needs space.

Likely candidate:

OTP A

because its TTL is closest to expiration.