Real-world example

Imagine your application has 100,000 users.

All users request:

GET /products

Your cache looks like this:

Redis
Key: products
TTL: 60 sec

For 60 seconds:

Users
   │
   ▼
Redis Cache ✅

Everything is fast.

After 60 seconds...

The cache expires.

:: -- :: 

Now 10,000 users arrive at exactly the 
same moment.

Instead of Redis:

Users
 │
 ├───────────────► DB
 ├───────────────► DB
 ├───────────────► DB
 ├───────────────► DB
 ├───────────────► DB
 ├───────────────► DB
 ├───────────────► DB
 └───────────────► DB

Now your database suddenly receives thousands of identical queries.


Result:

Database CPU spikes
Slow queries
High latency
Timeouts
Database may crash

This sudden rush is called the Thundering Herd Problem.


::: --- ::: 

Another example

Suppose you're building an e-commerce website.

Redis stores:

iphone_list
TTL = 30 sec

Traffic:

50,000 users

After 30 seconds:

Cache expires

↓

Everyone asks:

GET /iphone

Instead of one database query:

SELECT * FROM products

you get:

SELECT * FROM products
SELECT * FROM products
SELECT * FROM products
SELECT * FROM products
SELECT * FROM products
...

50,000 times

This is wasteful because every request needs the same data.


:::: --- :::: 


Why does it happen?

Timeline:

Time 0 sec

Cache exists
──────────────
Redis → OK

Time 60 sec

Cache expires ❌

↓

Thousands of requests arrive

↓

Everyone misses cache

↓

Everyone queries DB

↓

DB overloaded


::::::::: -------- ::::::::::::::: 

Solution 1: Cache Lock (Best solution)

When the cache expires:

First request:

User 1

↓

Cache Miss

↓

Acquire Lock

↓

Fetch DB

↓

Save Redis

↓

Release Lock

Other users:

User2

↓

Cache Miss

↓

Lock exists

↓

Wait

↓

Read Redis

Database is queried only once.

Flow:

10000 Users

      │
      ▼

Redis Miss

      │

Lock?

      │

  Yes

      │

Wait

      │

Redis Ready

      │

Response


::::::::::::::::::: 


Solution 2: Random TTL (Jitter)

Problem:

Cache A expires

10:00

Cache B expires

10:00

Cache C expires

10:00

Everything expires simultaneously.

Instead:

Cache A

58 sec

Cache B

63 sec

Cache C

70 sec

Cache D

61 sec

Example:

const ttl = 60 + Math.floor(Math.random() * 20);

await redis.set(
    key,
    JSON.stringify(data),
    "EX",
    ttl
);

Now cache expirations are spread out.

Solution 3: Stale-While-Revalidate (SWR)

When cache expires:

Instead of blocking users:

User

↓

Old Cache

↓

Return old data immediately

↓

Background updates cache

↓

Next users receive fresh data

Users don't wait, and only one background refresh is needed.

Solution 4: Background Cache Refresh

Refresh the cache before it expires.

Example:

TTL = 60 sec

At 55 sec

↓

Cron Job

↓

Fetch DB

↓

Update Redis

↓

TTL reset

Users almost never experience a cache miss.

Solution 5: Request Coalescing

If 5,000 identical requests arrive together:

Instead of:

5000 DB queries

Do:

5000 Requests

      │

Combine

      │

1 DB Query

      │

Share result

      │

5000 Responses

All waiting requests reuse the same database result.