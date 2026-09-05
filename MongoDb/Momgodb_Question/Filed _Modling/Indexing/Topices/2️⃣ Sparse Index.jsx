2️⃣ Sparse Index

Purpose: Only indexes documents that
 contain the field

Syntax:

db.manapis.createIndex({ phone: 1 }, { sparse: true })


Collection (all documents)
--------------------------------
Alice  phone=123
Bob    no phone
John   no phone

Sparse Index
--------------------------------
123



db.users.createIndex(
  { phone: 1 },
  {
    unique: true,
    sparse: true
  }
)



Easy Memory Trick

Unique Index

"No duplicates allowed."

Sparse Index

"Only index documents that have this field."




{ name: "Alice", phone: "123" }
{ name: "Bob" }
{ name: "John" }
{ name: "Karan", phone: "456" }

Now create a normal index:

db.manapis.createIndex({ phone: 1 })

MongoDB indexes every document.

Internally it looks like:

123
null
null
456

Documents without phone are indexed as null.

So the index contains:

123
456
null
null

This makes the index larger.

With Sparse Index

Create:

db.manapis.createIndex(
  { phone: 1 },
  { sparse: true }
)

Now MongoDB indexes only documents that actually have phone.

Collection:

{ name: "Alice", phone: "123" }
{ name: "Bob" }
{ name: "John" }
{ name: "Karan", phone: "456" }

Index contains only:

123
456

Bob and John are completely ignored.

Why Is This Useful?

Imagine:

10 million users

Only:

100,000 users

have a phone number.

Without sparse:

Index all 10 million docs

With sparse:

Index only 100,000 docs

Much smaller index.

Less RAM usage.

Faster index maintenance.

Real-World Example

User collection:

{
  name: "Jugal",
  email: "jugal@gmail.com"
}

Some users add a phone:

{
  name: "Karan",
  email: "karan@gmail.com",
  phone: "9999999999"
}

Many users never provide a phone number.

Create:

db.users.createIndex(
  { phone: 1 },
  { sparse: true }
)

Only users with a phone are indexed.

Sparse + Unique (Very Common)

Suppose phone is optional but must be unique if present.

db.users.createIndex(
  { phone: 1 },
  {
    unique: true,
    sparse: true
  }
)
