
3️⃣ Compound Index

Index on multiple fields { field1: 1, field2: 1 }

Example:

db.manapis.createIndex({ age: 1, name: 1 })

Key Rules:

Leftmost prefix rule

Queries must include the first field(s) to use index efficiently

{ age: 25 } → uses index ✅

{ name: "Grant" } → cannot use index ❌

Supports range queries on the last field of prefix

Supports sorting on indexed fields