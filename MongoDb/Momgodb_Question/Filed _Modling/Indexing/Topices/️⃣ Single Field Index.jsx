2️⃣ Single Field Index

Index on one field

Example:

db.manapis.createIndex({ age: 1 }) // ascending order
db.manapis.createIndex({ name: -1 }) // descending order


Good for queries filtering or sorting on that field

Example query using index:

db.manapis.find({ age: { $lt: 25 } })


Only scans keys in the index → IXSCAN