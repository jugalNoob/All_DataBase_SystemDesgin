🚀 1. What is explain()?

explain() shows:

Which index MongoDB used
Whether it used COLLSCAN or IXSCAN
How many documents were scanned
Execution time
Query efficiency



🧠 2. Basic syntax

db.users.find({ age: 25 }).explain()

Better (important in interviews):

db.users.find({ age: 25 }).explain("executionStats")

👉 This gives real performance data.



⚡ 3. Three explain modes (VERY IMPORTANT)


1. queryPlanner (basic plan)


shows chosen plan

no execution data

explain("queryPlanner")


2. executionStats (MOST USED in interviews)


shows real execution performance

explain("executionStats")


3. allPlansExecution (advanced)

compares multiple query plans

explain("allPlansExecution")


🔥 4. Real explain() output structure

You will see something like:

{
  "queryPlanner": {},
  "executionStats": {},
  "serverInfo": {}
}

Focus on executionStats 👇







🧠 5. Key fields in executionStats


✔ 1. nReturned

👉 number of documents returned

"nReturned": 10


✔ 2. totalDocsExamined

👉 how many documents MongoDB scanned

"totalDocsExamined": 100000

🔥 THIS IS VERY IMPORTANT

✔ 3. totalKeysExamined

👉 how many index entries were scanned

"totalKeysExamined": 10


✔ 4. executionTimeMillis

👉 query time in ms

"executionTimeMillis": 5


⚡ 6. COLLSCAN vs IXSCAN in explain()

❌ COLLSCAN example

"winningPlan": {

  "stage": "COLLSCAN"

}
Meaning:


scanned full collection

no index used

✅ IXSCAN example

"winningPlan": {
  "stage": "IXSCAN"
}

Meaning:

index used

fast lookup


