Designing indexes for a 10k–50k QPS MongoDB system is not about “adding more indexes” — it’s about controlling reads, writes, and query patterns like a system design problem.

Let’s break it like a real interview answer.

🚀 1. First Principle (Most Important)

👉 Index design = based on query patterns, not schema

You always start by asking:

What are the TOP read queries?
What are the TOP write paths?
What is latency target? (e.g. <50ms)
What is read/write ratio?#



🧠 2. System Assumption (10k–50k QPS)

Typical real system:

70% reads / 30% writes

Heavy filtering + pagination

Some sorting (latest data)

Some search (text/email)

Some analytics queries



⚡ 3. Golden Rule for High QPS

👉 Keep MINIMUM number of indexes that
 cover MAXIMUM traffic

Because:

Every write updates ALL indexes

Too many indexes = system slowdown at scale


🧱 4. Step-by-step Index Design Strategy

STEP 1: Identify top queries

Example API patterns:

1. GET users by email (login)

2. GET users by country + age filter

3. GET users by price + age filter

4. GET latest users (pagination)


5. Search name

STEP 2: Map queries → indexes

🔐 1. Login / Unique lookup


userSchema.index({ email: 1 }, { unique: true });

✔ MUST HAVE

✔ O(1) lookup

🔍 2. Filter queries (most important)

If frequent:

userSchema.index({ country: 1, age: 1 });

or

userSchema.index({ price: 1, age: 1 });

👉 Choose based on dominant traffic


⏱ 3. Time-based feed / pagination


userSchema.index({ date: -1 });

✔ Very important for feeds, dashboards

🔎 4. Search


userSchema.index({ name: "text" });

✔ Only for text search APIs

🧠 STEP 3: Remove redundancy (CRITICAL)

Bad:

(price, age)

(price, age, isEligible, hobby)

(country, age)

(country, age, _id)

👉 Problem:

write amplification

memory overhead

slow inserts/updates

⚡ STEP 4: Production-grade index set

For your schema, a clean real-world setup:

userSchema.index({ email: 1 }, { unique: true });

userSchema.index({ country: 1, age: 1 });

userSchema.index({ price: 1, age: 1 });

userSchema.index({ date: -1 });

userSchema.index({ name: "text" });

👉 Only 4–5 indexes max (ideal for high QPS)

⚙️ 5. Scaling logic at 10k–50k QPS


🟢 Read optimization

Index used first → reduces scanned docs

Then FETCH happens

Then filters applied

👉 Goal: keep IXSCAN high, COLLSCAN = 0

🔴 Write optimization

Every write updates indexes:

INSERT → update 4 indexes → cost increases

👉 Rule:

More indexes = slower writes at scale

🧠 6. Advanced System Design Concepts


✔ Index selection strategy

MongoDB picks:

best selective index

or compound index matching prefix




✔ Index intersection (danger)

If no perfect index:

MongoDB combines indexes → slower than compound index

✔ Covered query optimization (VERY IMPORTANT)

If query is:

find({ country: 1 }, { country: 1, age: 1 })

👉 If index includes both → no FETCH (super fast)

🚀 7. Real Interview Answer (use this)

👉 “For a 10k–50k QPS system, I design indexes based on query patterns. I keep only 4–6 indexes max to reduce write overhead. I prioritize compound indexes for high-frequency filters, unique index for login fields, and a time-based index for pagination. I avoid overlapping indexes to prevent write amplification and rely on explain plans to validate IXSCAN vs COLLSCAN.”

⚡ FINAL SUMMARY
✔ Do
Index based on real queries
Keep few but powerful indexes
Use compound indexes for filters
Use unique index for email
Use date index for feeds
❌ Don’t
Duplicate same fields in many indexes
Create index “just in case”
Ignore write cost
Over-index schema