2️⃣ Sparse Index

Purpose: Only indexes documents that contain the field

Syntax:

db.manapis.createIndex({ phone: 1 }, { sparse: true })


Example:

{ name: "Alice", phone: "123" }   // indexed
{ name: "Bob" }                   // no phone → not indexed


Use case: Optional fields in schema, large collections, avoid indexing nulls

✅ Reduces index size and improves query performance for fields not always present