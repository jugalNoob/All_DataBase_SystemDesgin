5. SWR (Stale While Revalidate)
Problem Solved

✅ Cache Stampede

Normal Cache

Cache expires:

User
  │
  ▼
Wait
  │
  ▼
DB

Slow.

SWR

Serve old cache.

User
  │
  ▼
Old Cache

Immediately.

Then:

Background Refresh

Updates cache later.

Flow
User
 │
 ▼
Redis (old value)
 │
 ▼
Response

Background
 │
 ▼
DB
 │
 ▼
Redis Update
Example

Instagram Feed

Even if feed is 5 seconds old:

Serve Feed

Refresh later.