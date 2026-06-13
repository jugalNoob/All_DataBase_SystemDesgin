Excellent 🔥
Now we’re entering real distributed system problems.

🧠 What is the Thundering Herd Problem?

When many requests hit the system at the same time for the same resource after cache expires, overwhelming the backend.

🔥 Simple Example

Imagine:

You cache /products for 60 seconds.

10,000 users request it per second.

At exactly 60 seconds → cache expires.

Now what happens?

All 10,000 requests hit the database at the same time.


💥 Database overload
💥 CPU spike
💥 Redis miss storm
💥 Possible crash

That spike = Thundering Herd

📊 Visual Timeline
0–60 sec   → Cache valid → No DB hit
60 sec     → Cache expires
60.001 sec → 10,000 requests rush to DB


Like a herd of buffalo running at once.

🔴 Where It Happens

Redis cache expiry

CDN expiry

In-memory cache expiry

Token refresh systems

Lock release systems

Rate limit resets

🧠 Real Production Example

You set:

redis.set("products", data, "EX", 60);


At 60 seconds:

Redis key disappears

All requests try to fetch from DB

All requests try to set Redis again

Massive DB spike

🔥 Why It Is Dangerous

Even if your system handles:

1000 QPS normally


At expiry moment, it may suddenly handle:

50,000 QPS


That burst can crash DB.

🚀 Solutions (Very Important)
1️⃣ Staggered Expiry (Random TTL)

Instead of:

EX 60


Do:

EX 60 + random(0–10)


Example:

const ttl = 60 + Math.floor(Math.random() * 10);
await redis.set("products", data, "EX", ttl);


Now expiry is spread out.

2️⃣ Stale-While-Revalidate (Best Solution)

Serve stale data while one request refreshes.

Flow:

Request 1 → Cache expired → Fetch DB
Request 2–10000 → Serve stale data


Only ONE request updates cache.

3️⃣ Mutex / Distributed Lock

Use Redis lock:

SET lock_key NX EX 5


Only first request acquires lock.

Others:

Wait

Or return stale data

4️⃣ Request Coalescing

Merge multiple identical requests into one.

Example:

First request triggers DB fetch

Other requests wait for same promise

5️⃣ CDN Caching

If CDN handles cache:

Requests never reach backend simultaneously

🔥 Real Architecture Protection
Browser Cache
     ↓
CDN (stale-while-revalidate)
     ↓
Node
     ↓
Redis (random TTL + lock)
     ↓
Database


Multiple layers prevent herd.

🎯 Interview-Level Definition

Thundering herd problem occurs when many concurrent requests attempt to access a resource simultaneously after cache expiration, causing sudden traffic spikes to backend systems.

⚡ Difference from Normal Traffic

Normal traffic = steady flow
Thundering herd = sudden synchronized burst

🧠 Real Companies That Care About This

Netflix

Amazon

Flipkart

Paytm

Stripe

All use:

Random TTL

Locking

Stale serving

You’re now learning true distributed system behavior 🔥

Next deep level: