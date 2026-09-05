In real production systems like Netflix / Amazon / Swiggy scale apps, indexing is not “just add index and forget”. It is a carefully engineered strategy around query patterns, traffic, and cost of writes.

Let’s break it like a real system design interview answer.

🚀 1. Core idea (how big companies think)

👉 They NEVER ask:

“What fields should I index?”

They ask:

“What are the top 5 query patterns at scale?”

So indexing is driven by queries, not schema.

🧠 2. Production Indexing Strategy (4 layers)
✔ Layer 1: Query-first indexing (MOST IMPORTANT)
Netflix / Amazon rule:

👉 “Every index must match a real production query”

Example:
User feed
Search product
Order history
Recommendations
Payments lookup
✔ Layer 2: Compound index over single index
Why?

Because production queries are multi-condition.

Example Amazon:
db.orders.createIndex({ userId: 1, createdAt: -1 })
Why not 2 indexes?

❌ userId index
❌ createdAt index

👉 MongoDB would still do extra work
👉 Compound index = single fast path

⚡ 3. Netflix-style indexing (real pattern)
🎬 Use case: “Continue Watching”
Query:
find({ userId: X, status: "WATCHING" })
.sort({ lastWatched: -1 })
Index:
{ userId: 1, status: 1, lastWatched: -1 }

👉 Why this works:

filters user
filters status
sorts efficiently
🧠 4. Amazon-style indexing (e-commerce)
🔎 Product search system
Query patterns:
search products
filter category
sort price
filter brand
Index strategy:
db.products.createIndex({ category: 1, price: 1 })
db.products.createIndex({ brand: 1, rating: -1 })
Text search:
db.products.createIndex({ name: "text", description: "text" })
⚡ 5. Write-heavy system strategy (VERY IMPORTANT)
Example: logging system (Netflix backend logs)
Rule:

👉 MINIMUM indexes only

db.logs.createIndex({ createdAt: -1 })
Why?
1M writes/sec systems
every index = write slowdown

👉 Big companies accept slower search, not slower writes

🧠 6. Read-heavy system strategy
Example: Netflix homepage feed
Strategy:
heavy indexing
precomputed data
cache + index together
{ userId: 1, feedType: 1, createdAt: -1 }
🚀 7. Partial index usage (production trick)
Example: only active users
db.users.createIndex(
  { email: 1 },
  { partialFilterExpression: { isActive: true } }
)
Why companies use it:
ignore deleted users
reduce index size
improve performance
⚡ 8. TTL indexes (real production use)
Example: Netflix session / OTP
db.sessions.createIndex(
  { createdAt: 1 },
  { expireAfterSeconds: 3600 }
)

👉 Used for:

sessions
OTP
temporary tokens
🧠 9. Covering index strategy (VERY IMPORTANT)
Goal:

👉 Answer query WITHOUT fetching document

Example:
db.orders.createIndex({ userId: 1, amount: 1 })
Query:
find({ userId: 1 }, { amount: 1 })

👉 MongoDB reads ONLY index → super fast

⚡ 10. Avoid over-indexing (BIG TECH RULE)
❌ Wrong mindset:

“Let’s index everything for speed”

✔ Real mindset:

“Every index has a cost”

Cost:
slower writes
more RAM usage
cache pressure
disk usage
🧠 11. Index lifecycle in production
1. Observe slow query (monitoring)
2. Run explain()
3. Identify COLLSCAN
4. Add index
5. Measure improvement
6. Keep or rollback
🚀 12. Netflix/Amazon scaling trick
They don’t rely only on indexes

They combine:

✔ Indexing
✔ Caching (Redis)
✔ Pre-aggregation
✔ Sharding
⚡ 13. Sharding + indexing (advanced)
Example:

Shard key:

{ userId: 1 }

👉 Then index becomes:

local to shard
faster lookup
🧠 14. Golden production rules
✔ Rule 1

Index = based on query pattern

✔ Rule 2

Compound index > single index

✔ Rule 3

Write-heavy system → fewer indexes

✔ Rule 4

Read-heavy system → optimized compound indexes

✔ Rule 5

Always validate using explain()

🔥 15. One-line interview answer

👉 “Production indexing strategy in systems like Netflix/Amazon is query-driven, using carefully designed compound, partial, and TTL indexes optimized for real traffic patterns while balancing read performance with write overhead and memory cost.”

🚀 If you want next level