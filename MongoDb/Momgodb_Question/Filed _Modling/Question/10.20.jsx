11. Referencing#


Q12. What is referencing?
Answer

Store related data separately and keep an ID/reference.

// users
{
  _id: 1,
  name: "Jugal"
}
// orders
{
  userId: 1,
  amount: 500
}

Think:

users
  ↓
userId
  ↓
orders

12. Advanced Modeling Question
Q13. Is embedding always better than referencing?
Answer

❌ No.

Choose based on:

Data size
Growth
Read pattern
Write pattern
Relationship
Access frequency

For example:

User → Profile

Small profile:

Embedding ✅

But:

User → Millions of Orders

Embedding all orders:

Bad idea ❌

Reference orders instead.

13. Normalization


Q14. What is normalization?
Answer

Normalization means organizing data to reduce
 unnecessary duplication.

Instead of:

Order 1 → Jugal → email
Order 2 → Jugal → email
Order 3 → Jugal → email

store:

users
   ↓
userId

orders
   ↓
userId

User information exists once.

14. Denormalization
Q15. Why would you intentionally duplicate data?
Answer

For faster/easier reads.

Example:

{
  orderId: 101,
  userId: 1,
  userName: "Jugal",
  product: "Laptop"
}

Now the order page doesn't necessarily need another lookup just to display the user's name.

Trade-off:

Denormalization
 ↓
Faster reads
 +
More duplication
 +
More update complexity
15. Important Concept
Q16. Is embedding the same thing as denormalization?
Answer

❌ No.

They are related but different.

Embedding / Referencing
        ↓
HOW RELATED DATA IS STORED

Normalization / Denormalization
        ↓
HOW DATA DUPLICATION IS MANAGED

Embedding often results in denormalization, but they're not synonyms.

16. Read Concern
Q17. What is read concern?
Answer

Read concern determines what consistency/visibility guarantee MongoDB provides for data returned by a read.

Example:

readConcern: "local"

means roughly:

Return data available on the node, without requiring majority commitment.

Whereas:

readConcern: "majority"

means:

Read data that has been majority committed under the applicable read semantics.

17. Read Concern vs Read Preference
Q18. What's the difference?

This is a very good interview question.

Read concern:
HOW CONSISTENT?
Read preference:
FROM WHICH NODE?

For example:

readConcern: "majority"
readPreference: "secondary"

means conceptually:

Read from secondary
+
Apply majority read consistency
18. Write Concern vs Read Concern
Q19. Difference?
Write concern:
"How strongly should MongoDB acknowledge my write?"

Example:

{ w: "majority" }
Read concern:
"What consistency/visibility should my read have?"

Example:

{ level: "majority" }
19. Indexing + Data Modeling
Q20. Your application has:
User
 ↓
Orders
 ↓
Millions of orders

Would you embed all orders?

Answer

Usually no.

Because:

User
 ↓
Millions of orders
 ↓
Huge document
 ↓
Large reads/writes
 ↓
Document growth problems

Better:

users
   ↓
userId
   ↓
orders

Then index:

db.orders.createIndex({
  userId: 1
})

Now:

db.orders.find({
  userId: 123
})

can efficiently use the index.

🔥 20. Advanced Real Project Question
Q21. You have an API:
GET /users/:id/orders

There are 50 million orders.

Your schema:

{
  _id: ObjectId,
  userId: ObjectId,
  createdAt: Date,
  amount: Number
}

What index would you consider?

Answer

A strong candidate is:

db.orders.createIndex({
  userId: 1,
  createdAt: -1
})

Why?

Your query might be:

db.orders.find({
  userId: userId
}).sort({
  createdAt: -1
}).limit(20)

The index matches:

userId
   ↓
createdAt DESC

So MongoDB can efficiently find:

User 123
   ↓
latest orders
   ↓
20 results

This is a real-world compound-index design.