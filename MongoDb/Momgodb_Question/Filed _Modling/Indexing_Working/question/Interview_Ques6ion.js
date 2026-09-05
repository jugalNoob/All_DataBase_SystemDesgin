Absolutely. Here is a MongoDB Indexing interview Q&A set, starting from beginner and going toward system-design level.

MongoDB Indexing — Interview Questions & Answers
🟢 Beginner Level
Q1. What is an index?

Answer:

An index is a separate data structure 
maintained by the database that helps it find
 documents faster without scanning the entire collection.

Collection
   │
   ├── Document 1
   ├── Document 2
   ├── Document 3
   └── ...
   
Index
   │
   └── field value → document reference
Q2. Why do we need indexes?

Without an index:

Query
 ↓
Collection Scan
 ↓
Check Document 1
Check Document 2
Check Document 3
...
Check Document 1,000,000

With an index:

Query
 ↓
Index
 ↓
Find matching key
 ↓
Document reference
 ↓
Document

Therefore, indexes can significantly improve query performance.

Q3. How do you create an index in MongoDB?
db.users.createIndex({ age: 1 })

1 means ascending order.

For descending:

db.users.createIndex({ age: -1 })
Q4. What does { age: 1 } mean?
{ age: 1 }

means:

Index field = age
Order = ascending

Conceptually:

22
22
26
30
40
Q5. Where is the index stored?

The index is stored as a separate database structure
 associated with the collection.

Think:

users
│
├── Documents
│
└── Indexes
      ├── age index
      ├── email index
      └── name index

Indexes consume additional storage.

🟢 Basic Query Questions
Q6. If I create an age index, what happens?
db.users.createIndex({ age: 1 })

MongoDB builds an index based on the age values.

Conceptually:

22 → Doc2
22 → Doc4
26 → Doc1
30 → Doc3

The index stores the indexed key along with information that allows MongoDB to locate the corresponding document.

Q7. What happens when I search age = 26?
db.users.find({ age: 26 })

Conceptually:

Query
 ↓
Age Index
 ↓
Find 26
 ↓
Document references
 ↓
Fetch documents
 ↓
Return result

MongoDB does not need to scan every document if the index is chosen by the query planner.

Q8. What happens if there is no index?

MongoDB may perform a collection scan:

Doc1 → check
Doc2 → check
Doc3 → check
Doc4 → check
...

For a very large collection, this can be expensive.

Q9. Does an index contain the complete document?

Usually, no.

Conceptually, think:

Index:

age = 26
   ↓
document reference

rather than:

age = 26
   ↓
entire user document

There are special cases such as covered queries where MongoDB can answer a query from index data without fetching the full document.

🟡 Multiple Fields
Q10. What is a compound index?

An index containing multiple fields.

db.users.createIndex({
    name: 1,
    age: 1
})

This is called a compound index.

Think:

name → age
Q11. How is { name: 1, age: 1 } organized?

Conceptually:

Jugal
 ├── 22
 ├── 26
 └── 30

Rahul
 ├── 22
 └── 30

Ravi
 └── 22

The first field is the primary ordering:

name
 ↓
age


Q12. Can this index support this query?
db.users.find({
    name: "Jugal"
})

Index:

{ name: 1, age: 1 }

Yes. ✅

Because name is the first field.

Q13. Can it support this?
db.users.find({
    name: "Jugal",
    age: 26
})

Yes. ✅

Because the query uses:

name → age

which matches the index ordering.

Q14. What about only age?
db.users.find({
    age: 26
})

Index:

{ name: 1, age: 1 }

This is generally not an efficient use of that
 compound index, because the query skips the first field.

Remember:

{name, age}

name              ✅
name + age        ✅
age               ❌ generally inefficient

This is the prefix rule.

🟡 Important Scenario
Q15. I have only an age index. User searches age + name. What happens?

Index:

{ age: 1 }

Query:

{
    age: 26,
    name: "Jugal"
}

MongoDB can potentially use the age index:

Query
 ↓
Age Index
 ↓
age = 26
 ↓
Doc1
Doc2
 ↓
Read actual documents
 ↓
Check name
 ↓
Jugal ✅
Rahul ❌

So the index helps with the age condition, while name may be checked after fetching candidate documents.

Q16. Would a compound index be better?

If this query is very common:

{
    age: 26,
    name: "Jugal"
}

you could consider:

db.users.createIndex({
    age: 1,
    name: 1
})

Then the index contains both fields.

🟠 Index Performance
Q17. Does an index always make queries faster?

No.

MongoDB's query planner chooses whether an index is useful.

For a very small collection, scanning the collection may sometimes be cheaper than using an index.

Q18. Why not create an index on every field?

Because indexes have costs:

More indexes
     ↓
More storage
     ↓
More memory/cache usage
     ↓
More work during writes

Every insert/update/delete may require index maintenance.

Q19. How do indexes affect INSERT?

Suppose:

db.users.createIndex({ email: 1 })

When inserting:

{
    name: "Jugal",
    email: "jugal@gmail.com"
}

MongoDB needs to update:

Collection
   +
Email Index

So writes can become more expensive.

Q20. How do indexes affect UPDATE?

If you update an indexed field:

db.users.updateOne(
    { email: "old@gmail.com" },
    { $set: { email: "new@gmail.com" } }
)

MongoDB must maintain the index as well.

Conceptually:

Old index entry
      ↓
Remove/update
      ↓
New index entry
Q21. How do indexes affect DELETE?

Deleting a document also requires maintaining its index entries.

Delete Document
      ↓
Remove document
      ↓
Remove corresponding index entries
🟠 Unique Index
Q22. What is a unique index?

A unique index prevents duplicate indexed values.

For example:

db.users.createIndex(
    { email: 1 },
    { unique: true }
)

Now:

jugal@gmail.com ✅
rahul@gmail.com ✅
jugal@gmail.com ❌

This is commonly used for fields such as email or username when uniqueness is required.

🟠 Index and NULL / Missing Values
Q23. What happens if documents don't contain the indexed field?

Suppose:

Doc1 → age: 26
Doc2 → age: 30
Doc3 → no age

The behavior depends on the type of index and query, and MongoDB has specific rules for missing/null indexed values.

For interviews, remember:

MongoDB indexes can contain entries corresponding to missing/null values, so indexing a field does not mean every document must have that field.

🟠 Sort
Q24. Can indexes help sorting?

Yes.

Suppose:

db.users.createIndex({
    age: 1
})

And:

db.users.find().sort({
    age: 1
})

The index is already ordered by age:

22
22
26
30
40

So the index can potentially help MongoDB avoid an expensive in-memory sort.

🟠 Query Planner
Q25. How does MongoDB decide which index to use?

MongoDB has a query planner.

Conceptually:

Query
  ↓
Query Planner
  ↓
Evaluate possible plans
  ↓
Choose efficient plan
  ↓
Execute

It doesn't simply say:

"An index exists, therefore I must use it."

Q26. How can I check whether MongoDB used an index?

Use:

db.users.find({
    age: 26
}).explain("executionStats")

You can inspect the execution plan.

Important stages include:

COLLSCAN

and:

IXSCAN

COLLSCAN → collection scan.

IXSCAN → index scan.

🔴 System Design Questions
Q27. In system design, how do you decide which fields to index?

Strong answer:

I don't index every field. I first identify the application's frequent and performance-sensitive query patterns. Then I create indexes that support those queries, including compound indexes for common multi-field filters and sorts. I also consider write overhead, storage, cardinality, and index size.

Q28. What is cardinality and why does it matter?

Cardinality means roughly how many distinct values a field has.

Example:

gender:
Male
Female

Low cardinality.

Whereas:

email:
a@gmail.com
b@gmail.com
c@gmail.com
...

has high cardinality.

High-cardinality fields often provide better filtering selectivity, though the usefulness of an index depends on the actual query and workload.

Q29. Should you index a boolean field?

Example:

isActive: true/false

A boolean has very low cardinality.

If 99% of your documents are:

isActive = true

an index on isActive may not provide much benefit for queries looking for true.

The actual data distribution and query pattern matter.

Q30. What is a covered query?

A query that can be answered entirely using the index without fetching the full documents.

Example index:

db.users.createIndex({
    email: 1,
    name: 1
})

Query:

db.users.find(
    { email: "jugal@gmail.com" },
    { name: 1, _id: 0 }
)

Conceptually:

Query
 ↓
Index
 ↓
email + name already available
 ↓
Return result

No document fetch may be necessary.

🔴 Advanced Compound Index Questions
Q31. Is the order of fields in a compound index important?

Extremely important.

These are different:

{ name: 1, age: 1 }

and:

{ age: 1, name: 1 }

The index ordering changes which queries can efficiently use the index.

Q32. How would you index this query?
db.orders.find({
    userId: 100,
    status: "paid"
})

If this is a frequent query:

db.orders.createIndex({
    userId: 1,
    status: 1
})

could be appropriate.

But in real system design, you should consider the full query pattern, including sorting and range conditions.

Q33. What about this query?
db.orders.find({
    userId: 100
}).sort({
    createdAt: -1
})

A potentially useful index is:

db.orders.createIndex({
    userId: 1,
    createdAt: -1
})

Conceptually:

userId
  ↓
100
  ↓
createdAt descending
  ↓
latest orders first

This is a very common backend pattern.

🔴 Real System Design Example

Imagine you're building an e-commerce application.

Users frequently request:

GET /orders?userId=123

Query:

db.orders.find({
    userId: 123
})

You create:

db.orders.createIndex({
    userId: 1
})

Then the architecture is:

Client
  │
  ▼
API Server
  │
  ▼
MongoDB
  │
  ▼
Query
  │
  ▼
Query Planner
  │
  ▼
userId Index
  │
  ▼
Matching documents

If the application changes and now frequently requests:

GET /orders?userId=123&sort=latest

you may change the index strategy to:

db.orders.createIndex({
    userId: 1,
    createdAt: -1
})
🔥 Most Important Interview Questions

If you're preparing for backend/system design interviews, master these first:

1. What is an index?
2. Why do we need indexes?
3. How does an index work?
4. What is a collection scan?
5. What is an index scan?
6. What is a single-field index?
7. What is a compound index?
8. What is the compound-index prefix rule?
9. Why does compound-index field order matter?
10. What happens if only age is indexed but query uses age + name?
11. Why not index every field?
12. How do indexes affect writes?
13. How do indexes affect storage?
14. What is a unique index?
15. Can indexes help sorting?
16. What is a covered query?
17. What is cardinality/selectivity?
18. How do you check whether MongoDB uses an index?
19. How does the query planner choose an index?
20. How do you design indexes in a large-scale system?
🧠 One picture to remember everything
                    QUERY
                      │
                      ▼
                Query Planner
                      │
             ┌────────┴────────┐
             │                 │
             ▼                 ▼
          INDEX             NO INDEX
             │                 │
             ▼                 ▼
        IXSCAN             COLLSCAN
             │                 │
             ▼                 ▼
     Find matching keys   Scan documents
             │
             ▼
    Document references
             │
             ▼
      Fetch documents
             │
             ▼
          RESULT

And the system-design rule:

Create indexes based on your read/query patterns, not simply because a field exists.

That one sentence is extremely important for interviews.