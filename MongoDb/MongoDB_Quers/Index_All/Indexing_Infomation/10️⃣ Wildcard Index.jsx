10️⃣ Wildcard Index

Definition: Indexes all fields under a path (dynamic fields).

Syntax:

db.events.createIndex({ "$**": 1 })


Use case: Schemaless documents, unpredictable field names