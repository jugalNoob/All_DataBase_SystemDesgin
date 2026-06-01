2. Distributed Lock
Problem Solved

✅ Cache Breakdown

✅ Cache Stampede

Without Lock

Cache expires:

product:iphone

1000 users request:

Redis MISS
Redis MISS
Redis MISS
Redis MISS

All hit DB.

1000 Database Queries


With Lock

Only one request enters.

Request 1
   │
   ▼
DB Query

Others wait.

Request 2
Request 3
Request 4

After cache rebuild:

Redis HIT


::--:

Analogy

One person cooks.

Others wait.

Kitchen
  │
Cook Once
  │
Everyone Eats
3. RedLock