         ┌─────────────┐
         │   User      │
         └─────┬───────┘
               │ GET /products/101
               ▼
       ┌──────────────────┐
       │   L1 Cache        │   ← In-memory per Node.js server
       │ (Node-cache / Map)│
       └─────┬────────────┘
  HIT  │       │ MISS
 0.1ms │       ▼
       │  ┌─────────────┐
       │  │  Redis Cache│  ← Distributed shared cache
       │  │  (prewarmed)│
       │  └─────┬───────┘
       │HIT     │ MISS
       │1–2ms   ▼
       │     ┌─────────────┐
       │     │ MongoDB DB   │ ← Slow disk / primary DB
       │     └─────────────┘
       ▼
    Response with data






    💡 Notes

1:: L1 Cache:

Very fast, per-server memory.

Hits are sub-millisecond.

2:: Redis Cache:

Shared across all servers.

Prewarmed before traffic spike → avoids DB load.

Hits: ~1–2 ms

2:: MongoDB:

Only queried if cache misses occur.

Typical latency: 5–50 ms depending on query.

3:: Prewarming:

Popular items loaded into Redis before traffic spike (e.g., 9 AM).

Parallel prewarming reduces load time.

Versioned Cache Keys:

Example: product:101:v7

Ensures old cache is ignored when product updates → no stale data.