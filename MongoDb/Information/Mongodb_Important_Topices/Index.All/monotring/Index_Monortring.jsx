To measure MongoDB index performance in real systems (10k–100k req/min) 
you need to look at query execution metrics, not just whether an index exists.
 Here are the main tools and metrics used in production.

1️⃣ Use explain("executionStats") (Most Important)

This shows how MongoDB executes the query.




db.users.find({ country: "IN" }).explain("executionStats")


| Metric                | Meaning               | Good Value |
| --------------------- | --------------------- | ---------- |
| `stage`               | Query stage used      | `IXSCAN`   |
| `totalDocsExamined`   | Documents scanned     | small      |
| `totalKeysExamined`   | Index entries scanned | small      |
| `executionTimeMillis` | Query time            | low        |
| `nReturned`           | Result count          | depends    |


✅ Good Query (Using Index)

Example output:

stage: IXSCAN
totalDocsExamined: 10
totalKeysExamined: 10
executionTimeMillis: 2


Meaning:

✔ Index used
✔ Very fast query

❌ Bad Query (No Index)
stage: COLLSCAN
totalDocsExamined: 500000
executionTimeMillis: 450


Meaning:

❌ Full collection scan
❌ Very slow

2️⃣ Compare Before and After Index

Example:

Query
db.users.find({ email: "abc@gmail.com" })

Before index
COLLSCAN
totalDocsExamined: 200000
executionTimeMillis: 350

After index
db.users.createIndex({ email: 1 })


Now:

IXSCAN
totalDocsExamined: 1
executionTimeMillis: 1


Huge improvement 🚀

3️⃣ Check Index Usage

Use:

db.users.aggregate([{ $indexStats: {} }])


Output shows:

name: email_1
accesses: 120000


Meaning:

Index used 120k times

Detect unused indexes
accesses: 0


👉 Safe to remove.

4️⃣ Monitor Slow Queries

Enable profiling:

db.setProfilingLevel(1, { slowms: 50 })


Meaning:

Log queries slower than 50 ms.

Check logs:

db.system.profile.find().pretty()


Look for:

planSummary: COLLSCAN

5️⃣ Use db.collection.stats()
db.users.stats()


Important fields:

Field	Meaning
size	data size
totalIndexSize	total index memory
nindexes	number of indexes

Example:

size: 500MB
totalIndexSize: 1.2GB


⚠️ Index bigger than data → bad design.

6️⃣ Check Query Planner

Use:

db.users.find({ country: "IN" }).explain("queryPlanner")


Look for:

winningPlan: IXSCAN


MongoDB chooses best index automatically.

7️⃣ Check Covered Queries (Ultra Fast)

Example:

db.users.find(
  { country: "IN" },
  { name: 1, age: 1, _id: 0 }
)


Index:

{ country: 1, name: 1, age: 1 }


Explain result:

stage: PROJECTION_COVERED


Meaning:

✔ No document read
✔ Only index used
✔ Extremely fast

8️⃣ Real Production Metrics

At 10k–100k req/min you monitor:

| Metric         | Target            |
| -------------- | ----------------- |
| Query latency  | <10 ms            |
| Index hit rate | >95%              |
| Docs examined  | near result count |
| Index memory   | fits in RAM       |


9️⃣ Production Monitoring Tools

Real companies use:

MongoDB Atlas Metrics

Prometheus + Grafana

New Relic

Datadog

Important charts:

Query latency

Index usage

Cache hit ratio

Disk reads

🔟 Example Debugging Flow

When query is slow:

1️⃣ Run:

.explain("executionStats")


2️⃣ Check:

COLLSCAN ?


3️⃣ Add index.

4️⃣ Re-test query.

🧠 Interview-Level Answer

If interviewer asks:

“How do you measure index performance?”

Answer:

I analyze queries using explain("executionStats"), check totalDocsExamined vs nReturned, monitor index usage via $indexStats, and track slow queries using the MongoDB profiler. I also ensure indexes fit in memory and maintain high index hit rates.

✅ If you want, I can also show you:

MongoDB index optimization for 100 million records

Real schema for Node.js + MongoDB at 100k req/min

Common index mistakes that crash production systems.