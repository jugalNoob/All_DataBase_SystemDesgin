8. Use Explain Plan

MOST IMPORTANT for optimization.

db.orders.aggregate(pipeline).explain("executionStats")

Look for:

Bad:

COLLSCAN

Good:

IXSCAN

Also check:

totalDocsExamined
totalKeysExamined
executionTimeMillis