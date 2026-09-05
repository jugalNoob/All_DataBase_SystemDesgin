
3️⃣ Compound Index

Index on multiple fields
 { field1: 1, field2: 1 }

Example:

Interview One-Liner
Compound Index

A compound index indexes multiple
 fields and follows the leftmost
  prefix rule.

Example:

db.users.createIndex({
  age: 1,
  name: 1
})





Let's first finish Compound
 Index, then I'll explain TTL Index.

Compound Index
db.manapis.createIndex({
  age: 1,
  name: 1
})

MongoDB creates one
 index using both fields.

Think of it as sorting data like:

age      name
----------------
20       Alice
20       Bob
25       Grant
25       John
30       Karan
Query 1
db.manapis.find({
  age: 25
})

✅ Uses index

Because age is the first field.

Query 2
db.manapis.find({
  age: 25,
  name: "Grant"
})

✅ Uses index efficiently

MongoDB first finds age=25 then name=Grant.

Query 3
db.manapis.find({
  name: "Grant"
})

❌ Usually cannot efficiently use this compound index.

Because the index starts with:

age

not:

name

This is called the Leftmost Prefix Rule.

Easy Memory Trick

Index:

{
  age: 1,
  name: 1
}

Can efficiently support:

{ age: 25 }                 ✅
{ age: 25, name: "Grant" }  ✅

But not:

{ name: "Grant" }           ❌