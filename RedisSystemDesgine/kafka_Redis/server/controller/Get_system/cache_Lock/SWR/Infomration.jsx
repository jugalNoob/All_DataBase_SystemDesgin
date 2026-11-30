Stale-While-Revalidate (SWR) in Redis
Stale-while-revalidate means: return old cached data immediately, while updating the cache in the background.

It helps your Node.js API respond quickly and reduces the chance of a cache stampede.
1. Understand with an example
Suppose your API returns user information and Redis caches it.

At 10:00 — Fresh cache

Redis contains { name: "Jugal", age: 25 }.

Fresh



At 10:01 — Fresh period ends

The data is now considered stale, but is still available.

Stale



A user requests the API

Return the old data immediately. Start refreshing it in the background.




Refresh completes

Redis now contains the newest data for the next request.



The important difference:
- Normal cache expiration: the value disappears, so the next request may wait for the database.
- Stale-while-revalidate: keep the old value available for a while, serve it immediately, and refresh it asynchronously.
2. How to implement it with Node.js + Redis (ioredis)
We will use two Redis keys to track the cache:
Redis key	Purpose	Expiration
user:123	Stores the actual data	5 minutes
user:123:fresh	Tells us the data is fresh	30 seconds
lock:user:123	Prevents multiple background refreshes	10 seconds

This means the data stays available for up to 5 minutes, but we refresh it after the first 30 seconds.