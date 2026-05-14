9️⃣ Covered Queries (Index-Only)

Definition: Query where all fields returned are in the index → avoids fetching documents.

Example:

db.manapis.createIndex({ age: 1, name: 1 })
db.manapis.find({ age: { $lt: 25 } }, { age: 1, name: 1, _id: 0 })


Benefits: Maximum performance, IXSCAN only, totalDocsExamined = 0