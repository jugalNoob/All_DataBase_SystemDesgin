When does User 2 use the lock?

Only in this situation:

User 1                         User 2
  ↓                              ↓
cache MISS                    cache MISS
  ↓                              ↓
gets lock                     tries lock
  ↓                              ↓
MongoDB ⏳                     NX ❌
  ↓                              ↓
creating cache                sleep/check
  ↓                              ↓
Redis cache ✅ ←─────────────── Redis cache