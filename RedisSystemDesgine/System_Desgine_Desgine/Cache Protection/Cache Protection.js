
Cache Protection

✅ Bloom Filter

✅ RedLock

✅ Distributed Lock

✅ Jitter

✅ SWR

✅ Background Refresh


| Problem           | Solution                  |
| ----------------- | ------------------------- |
| Cache Penetration | Bloom Filter, Null Cache  |
| Cache Breakdown   | Distributed Lock, RedLock |
| Cache Avalanche   | Jitter                    |
| Cache Stampede    | SWR, RedLock              |
| Thundering Herd   | Jitter, Rate Limit        |


Easy Memory Trick
Bloom Filter
Check before DB
Distributed Lock
One request rebuilds cache
RedLock
Safer Redis lock
Jitter
Random TTL
SWR
Serve old data
Refresh later
Background Refresh
Update cache before users ask
Real Production Example

For a Home API:

Bloom Filter       ❌ (usually not needed)
Distributed Lock  ✅
RedLock           ✅
Jitter            ✅
SWR               ✅
Background Refresh ✅

A common production flow is:

User
 │
 ▼
Redis
 │
 ▼
SWR
 │
 ▼
Background Refresh
 │
 ▼
MongoDB

This keeps responses fast while protecting the database from traffic spikes and cache rebuild storms.