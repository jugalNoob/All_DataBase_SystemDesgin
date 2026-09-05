4. Most important additions for you

If your goal is Backend + System Design interviews, don't spend equal time on all 24.

Prioritize these:

⭐⭐⭐⭐⭐ Cache-Aside
⭐⭐⭐⭐⭐ Cache Penetration
⭐⭐⭐⭐⭐ Cache Breakdown
⭐⭐⭐⭐⭐ Cache Avalanche
⭐⭐⭐⭐⭐ Thundering Herd / Stampede
⭐⭐⭐⭐⭐ Hot Key
⭐⭐⭐⭐⭐ Cache Invalidation
⭐⭐⭐⭐⭐ SWR
⭐⭐⭐⭐⭐ Distributed Lock
⭐⭐⭐⭐⭐ Cache Warming
⭐⭐⭐⭐⭐ L1 + L2 Cache
⭐⭐⭐⭐⭐ Cache Eviction
⭐⭐⭐⭐⭐ Cache Consistency
⭐⭐⭐⭐⭐ HTTP Cache + ETag
⭐⭐⭐⭐⭐ Write-Through
⭐⭐⭐⭐⭐ Write-Behind

Then advanced:

⭐⭐⭐⭐ Refresh-Ahead
⭐⭐⭐⭐ Request Coalescing
⭐⭐⭐⭐ Versioned Cache Keys
⭐⭐⭐⭐ Negative Caching
⭐⭐⭐⭐ Probabilistic Early Expiration
⭐⭐⭐⭐ Hot-Key Replication
⭐⭐⭐ Cache Admission
⭐⭐⭐ Cache Compression
⭐⭐⭐ Cache Tags
One important distinction

You currently have Thundering Herd, SWR, Distributed Lock, Jitter, and in-flight deduplication. These are related but not the same thing:

Cache expires
      ↓
Many requests arrive
      ↓
Thundering Herd / Cache Stampede
      ↓
Possible solutions
      ├── Distributed Lock
      ├── In-flight Deduplication
      ├── SWR
      ├── Refresh-Ahead
      ├── Jitter
      └── Background Refresh

That relationship is worth keeping as a dedicated architecture diagram in your notes.