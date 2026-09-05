🔥 MongoDB Advanced Interview Questions + Answers
1. Indexing — Basic → Advanced
Q1. What happens internally when you create an index?

Answer:

MongoDB creates a separate index structure 
containing index keys and references to documents.

For:

db.users.createIndex({ age: 1 })

conceptually:

Collection
────────────────
A → age 30
B → age 20
C → age 40

Index
────────────────
20 → B
30 → A
40 → C

The collection itself isn't sorted.
 The index is ordered by the indexed key.

Q2. Why can an index make GET faster but POST slower?

Answer:

GET can use the index:

GET
 ↓
Index
 ↓
Find matching documents

But INSERT must update the indexes:

POST
 ↓
Insert document
 ↓
Update age index
 ↓
Update email index
 ↓
Update name index

Therefore:

More indexes
 ↓
Faster reads
 +
More write overhead
 +
More storage
2. Single vs Compound Index
Q3. You have:
db.users.createIndex({ name: 1, age: 1 })

Which queries can efficiently use this index?

Answer

Good:

{ name: "Jugal" }

Good:

{ name: "Jugal", age: 26 }

But:

{ age: 26 }

doesn't get the same direct benefit because age isn't the prefix.

Think:

{name, age}

name
 ↓
 age

MongoDB can efficiently navigate through the index beginning with name.

3. Compound Index Order
Q4. Are these two indexes equivalent?
{name: 1, age: 1}

and

{age: 1, name: 1}
Answer

❌ No.

The first organizes:

name → age

The second organizes:

age → name

Therefore, field order matters.

4. Explain
Q5. What is the difference between COLLSCAN and IXSCAN?
Answer
COLLSCAN
 ↓
Scan collection

MongoDB examines documents directly.

IXSCAN
 ↓
Scan index
 ↓
Find matching document references

MongoDB uses an index.

5. Explain Performance
Q6. Explain this result:
{
  nReturned: 10,
  totalDocsExamined: 100000,
  totalKeysExamined: 100000
}
Answer

MongoDB:

Examined → 100,000 index entries
Examined → 100,000 documents
Returned → 10 documents

That's potentially inefficient.

The query is doing a lot of work for only 10 results.

6. Important Explain Question
Q7. What does this mean?
{
  nReturned: 10,
  totalDocsExamined: 0,
  totalKeysExamined: 10
}
Answer

This can indicate a covered query.

MongoDB obtained the required result from the index
 without fetching the actual documents.

Query
 ↓
Index
 ↓
Result

No document fetch

7. Index + Sorting

Q8. You have:
db.users.createIndex({ age: 1 })

Then:

db.users.find().sort({ age: 1 })

Why can the index help?

Answer

The index is already ordered by age:

20
25
30
40

MongoDB can walk the index in order instead of doing a separate large in-memory sort.

8. Compound Index + Sort


Q9. You create:
db.users.createIndex({
  country: 1,
  age: 1
})

Why can this be useful for:

db.users.find({
  country: "India"
}).sort({
  age: 1
})
Answer

The index is organized:

country
   ↓
age

Conceptually:

India
 ├── 20
 ├── 25
 └── 30

USA
 ├── 22
 └── 40

MongoDB can locate:

country = India

and then traverse the ages in order.

9. Data Modeling
Q10. What is the difference between 1:1, 1:M and M:M?
Answer
1:1
One → One

1:M
One → Many

M:M
Many → Many

Example:

User → Profile
1:1
User → Orders
1:M
Students ↔ Courses
M:M
10. Embedding vs Referencing
Q11. What is embedding?
Answer

Store related data inside the same document.

{
  name: "Jugal",
  address: {
    city: "Jammu"
  }
}

Think:

One document
 └── related data