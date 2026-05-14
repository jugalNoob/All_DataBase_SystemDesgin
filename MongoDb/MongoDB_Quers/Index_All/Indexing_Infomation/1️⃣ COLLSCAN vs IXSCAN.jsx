1️⃣ COLLSCAN vs IXSCAN

| Stage        | What It Means                                                     | Pros                                                | Cons                                   |
| ------------ | ----------------------------------------------------------------- | --------------------------------------------------- | -------------------------------------- |
| **COLLSCAN** | Collection scan — MongoDB reads **all documents**                 | Simple, works always                                | Slow on large collections, inefficient |
| **IXSCAN**   | Index scan — MongoDB uses **an index** to find matching documents | Fast, reduces docs scanned, range queries efficient | Needs proper index created             |


Example:

// Without index → COLLSCAN
db.manapis.find({ age: { $lt: 25 } }).explain("executionStats")

// With index on age → IXSCAN
db.manapis.createIndex({ age: 1 })
db.manapis.find({ age: { $lt: 25 } }).explain("executionStats")