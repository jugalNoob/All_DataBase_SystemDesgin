8️⃣ Hashed Index8️⃣ Hashed Index

Definition: Hashes field values for sharding and equality queries.

Syntax:

db.users.createIndex({ _id: "hashed" })


Use case: Sharding key, evenly distribute data across shards.

Notes: Only equality queries, range queries not supported.


db.manapis.createIndex({ name: "hashed" })