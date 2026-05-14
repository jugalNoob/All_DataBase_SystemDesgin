1️⃣ Unique Index

Purpose: Prevent duplicate values in a field

Syntax:

db.manapis.createIndex({ email: 1 }, { unique: true })


Example:

{ email: "alice@example.com" }
{ email: "bob@example.com" }
{ email: "alice@example.com" }  // ❌ duplicate, MongoDB will reject


Use case: User login systems, unique IDs, SKU numbers

✅ Guarantees data integrity

db["manapis"].createIndex(
  { name: 1 },
  { unique: true }  // ensures no duplicate names
)
