Perfect — this is where most developers become senior-level 🚀
Let’s go step-by-step on how to measure index performance using real metrics (production mindset).

🧠 1. What does “index performance” actually mean?

You’re measuring:

👉 How efficiently MongoDB uses your index

Not just:

“index exists” ❌
But:

“index is actually helping queries” ✅

🔍 2. Most Important Tool → explain()
✅ Basic Usage
db.users.find({ country: "IN" }).explain("executionStats")

🔥 Sample Output (simplified)
{
  "executionStats": {
    "executionSuccess": true,
    "nReturned": 10,
    "totalKeysExamined": 10,
    "totalDocsExamined": 10
  },
  "queryPlanner": {
    "winningPlan": {
      "stage": "IXSCAN"
    }
  }
}

📊 3. Key Metrics You MUST Understand
✅ 1. stage
🔥 Values:

IXSCAN ✅ → using index (GOOD)

COLLSCAN ❌ → full collection scan (BAD)

👉 Rule:

Always aim for IXSCAN

✅ 2. totalDocsExamined

👉 How many documents MongoDB scanned

Example:

totalDocsExamined: 100000 ❌
nReturned: 10


👉 Problem:

Scanning too much data

✅ 3. totalKeysExamined

👉 How many index entries scanned

👉 Ideal:

totalKeysExamined ≈ nReturned

✅ 4. nReturned

👉 Actual result count

⚡ 4. Golden Performance Rule

👉 Best case:

totalDocsExamined == nReturned


👉 Worst case:

totalDocsExamined >> nReturned ❌

🚀 5. Real Examples
❌ Case 1: No Index
db.users.find({ country: "IN" }).explain("executionStats")


Output:

stage: COLLSCAN ❌
totalDocsExamined: 1,000,000


👉 Very slow

✅ Case 2: With Index
index({ country: 1 })


Output:

stage: IXSCAN ✅
totalDocsExamined: 1000


👉 Faster

🔥 Case 3: Perfect Index (Compound)
index({ country: 1, age: 1 })


Query:

find({ country: "IN", age: 25 })


Output:

totalDocsExamined: 10
nReturned: 10 ✅


👉 BEST performance

🧪 6. Covered Query (Ultra Fast)
index({ country: 1, age: 1, name: 1 })


Query:

find({ country: "IN" }, { name: 1, age: 1 })


Output:

totalDocsExamined: 0 🔥


👉 No document read → only index used

📉 7. Real Metrics in Production
✅ MongoDB Profiler

Enable:

db.setProfilingLevel(1, { slowms: 100 })


👉 Tracks:

Slow queries

Execution time

✅ Check Slow Queries
db.system.profile.find().sort({ ts: -1 }).limit(5)

✅ Logs (Production)

Look for:

COLLSCAN
IXSCAN
keysExamined
docsExamined
millis

⚡ 8. Performance Red Flags 🚨

If you see:

COLLSCAN ❌
docsExamined >> returned ❌
keysExamined >> returned ❌
executionTimeMillis high ❌


👉 Means:

Index missing OR wrong

🧠 9. Advanced: Index Efficiency Ratio

👉 Formula:

Efficiency = nReturned / totalDocsExamined

Example:
nReturned = 10
docsExamined = 1000

Efficiency = 1% ❌ (BAD)

Ideal:
Efficiency ≈ 100% ✅

🚀 10. Debug Workflow (Real World)

Follow this ALWAYS:

Step 1:

Run:

.explain("executionStats")

Step 2:

Check:

IXSCAN?

docsExamined?

Step 3:

If bad → create index

Step 4:

Re-run explain

🔥 11. Pro Tips (Senior Level)
✅ Use .hint() (force index)
db.users.find({ country: "IN" }).hint({ country: 1 })

✅ Drop unused indexes
db.users.getIndexes()
db.users.dropIndex("index_name")

✅ Index size check
db.users.stats()

🎯 Final Interview Answer

If asked:

👉 “How do you measure index performance?”

Say:

“I use explain with executionStats to analyze IXSCAN vs COLLSCAN, check docsExamined vs returned ratio, monitor slow queries via profiler, and optimize indexes to minimize scanned documents.”