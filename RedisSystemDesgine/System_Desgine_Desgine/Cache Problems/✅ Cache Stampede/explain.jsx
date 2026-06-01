4. Cache Stampede

4. Cache Stampede
Meaning

Many requests try rebuilding the same cache simultaneously.

Example:

home:page

Expires.

1000 users arrive.

All do:

Redis MISS

All hit DB.

1000 DB Queries

For the same data.

Solution
RedLock

Only one request rebuilds cache.

Request 1
   │
   ▼
DB
   │
   ▼
Redis SET

Others wait.

Solution 2

SWR (Stale While Revalidate)

Serve old cache.

Refresh in background.

User
  │
  ▼
Old Cache

No waiting.