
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

