🟡 Level 2 – Real Problems

❓ What is Cache Penetration?

When requests come for non-existent data

💥 Problem:

Cache miss → DB hit every time

✅ Solution:

Store NULL in cache

Use Bloom Filter


❓ What is Cache Breakdown (Hot Key Problem)?

Single key expires → thousands of requests hit DB

💥 Example:

Viral post cache expires

✅ Solution:

Distributed Lock (Redlock)

Never expire hot keys

Background refresh (SWR)


❓ What is Cache Avalanche?

Many keys expire at same time → DB crash

✅ Solution:

Add TTL randomness (Jitter)

Multi-layer cache (CDN + Redis)

Rate limiting

❓ What is Thundering Herd Problem?

Many requests simultaneously recompute same data

✅ Solution:

Request coalescing (in-flight deduplication)
Locking

