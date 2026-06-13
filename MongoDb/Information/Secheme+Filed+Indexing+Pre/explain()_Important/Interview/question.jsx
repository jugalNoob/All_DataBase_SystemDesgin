🔥 7. Real interview example


Query:

db.users.find({ age: 25 })

Explain output:


{
  "executionStats": {
    "nReturned": 10,
    "totalDocsExamined": 100000,
    "executionTimeMillis": 120
  }

}

👉 Problem:

scanned 100k docs

returned only 10

👉 BAD QUERY ❌



🚀 8. After adding index


db.users.createIndex({ age: 1 })


Explain output:
{
  "executionStats": {
    "nReturned": 10,
    "totalDocsExamined": 10,
    "totalKeysExamined": 10,
    "executionTimeMillis": 2
  }
}
👉 Improvement:


| Metric        | Before | After |
| ------------- | ------ | ----- |
| Docs examined | 100000 | 10    |
| Time          | 120ms  | 2ms   |



🧠 9. Most important interview concept
✔ Index efficiency formula:
If totalDocsExamined ≈ nReturned → GOOD
If totalDocsExamined >> nReturned → BAD
🔥 10. Real interview questions using explain()
❓ Q1: Why is query slow even after index?

👉 Answer using explain:

totalDocsExamined still high
index not used
wrong index order
❓ Q2: How do you confirm index is used?

👉 Check:

"stage": "IXSCAN"
❓ Q3: What is a bad explain output?

👉 Example:

"totalDocsExamined": 1000000,
"nReturned": 5

👉 means full scan happened

❓ Q4: Why MongoDB chooses COLLSCAN instead of index?
collection is small
query returns large % of data
index not selective
❓ Q5: How do you optimize slow query?

👉 Steps:

Run explain()
Check COLLSCAN
Add compound index
Reduce scanned documents
⚡ 11. Advanced explain insight (senior level)
✔ MongoDB query optimizer:
tries multiple plans
selects fastest using stats
caches winning plan
✔ Winning plan =
fastest execution plan chosen by MongoDB
🚀 12. Real-world system design usage

In production (Node.js apps):

API slow → run explain()
check COLLSCAN
add index
re-test explain()
🔥 13. One-line interview answer

👉 “MongoDB explain() shows query execution plan, index usage (IXSCAN or COLLSCAN), documents examined, and execution time, helping optimize queries by reducing full collection scans.”