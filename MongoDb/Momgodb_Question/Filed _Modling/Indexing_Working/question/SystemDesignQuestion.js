Yes. This is a very common backend/system-design interview question. The easiest way to answer it is to explain how an index is created, why it is created, and what trade-offs it introduces.

1. Why do we create an index?

Suppose you have 10 million users:

users collection
────────────────────
1
2
3
...
10,000,000

You frequently run:

db.users.find({ email: "jugal@gmail.com" })

Without an index, MongoDB may need to scan many documents:

Document 1 → ❌
Document 2 → ❌
Document 3 → ❌
...
Document 8,932,123 → ✅

This is called a collection scan.

So we create:

db.users.createIndex({ email: 1 })

Now MongoDB maintains a separate index structure:

EMAIL INDEX

aman@gmail.com  → Document 3
jugal@gmail.com → Document 1
rahul@gmail.com → Document 2
ravi@gmail.com  → Document 4

Now MongoDB can search the index first:

Query
  │
  ▼
Index
  │
  ▼
email = jugal@gmail.com
  │
  ▼
Document reference
  │
  ▼
Document

Main reason:

We create indexes to make frequently used queries faster by avoiding unnecessary collection scans.

2. How is an index created?

You tell MongoDB which field you want indexed:

db.users.createIndex({ email: 1 })

MongoDB then builds an index structure for that field.

Conceptually:

users collection
       │
       ├───────────────┐
       │               │
       ▼               ▼
 Documents          Index
                    │
                    ▼
              email → reference

For example:

Collection

Doc 1 → { name: "Jugal", email: "jugal@gmail.com" }
Doc 2 → { name: "Rahul", email: "rahul@gmail.com" }
Doc 3 → { name: "Aman",  email: "aman@gmail.com" }


Index

aman@gmail.com  → Doc 3
jugal@gmail.com → Doc 1
rahul@gmail.com → Doc 2

The index is sorted/organized, allowing efficient navigation.

3. What happens when a query comes?

You run:

db.users.find({
    email: "jugal@gmail.com"
})

MongoDB's query optimizer considers available indexes.

Conceptually:

              Query
                │
                ▼
       Query Optimizer
                │
                ▼
          Email Index
                │
                ▼
     Find "jugal@gmail.com"
                │
                ▼
       Document reference
                │
                ▼
          User document

Instead of:

Collection
    ↓
Scan 10 million documents

it can use:

Index
  ↓
Find matching key
  ↓
Fetch matching document
4. How does the index actually work?

For a normal MongoDB index, a useful mental model is a B-tree-style ordered structure.

For:

db.users.createIndex({ age: 1 })

Think:

                 26
               /    \
             22      30
            /  \
          Doc2 Doc4

The exact internal structure is more complicated, but this is enough for system-design understanding.

The important idea is:

Index
  ↓
Ordered keys
  ↓
Efficient search
  ↓
Document references
5. Why not index every field?

This is very important in system design.

You might think:

"If indexes make queries faster, let's create indexes on everything."

❌ Bad idea.

Indexes have costs.

Index takes storage
Database
│
├── Documents
│
└── Indexes
      ├── email index
      ├── age index
      ├── name index
      └── phone index

More indexes = more storage.

Index makes writes more expensive

Suppose:

db.users.insertOne({
    name: "Jugal",
    email: "jugal@gmail.com",
    age: 26
})

MongoDB must update:

Collection
    +
Email Index
    +
Age Index
    +
Name Index

So:

More indexes
     ↓
More index maintenance
     ↓
More write overhead

Therefore:

Indexes improve read performance but add storage and write/update overhead.

6. How do you decide what to index?

In system design, don't say:

"I index every field."

Instead say:

I identify the application's most frequent and performance-sensitive query patterns, then create indexes based on those queries.

For example, your application frequently does:

db.users.find({ email: "..." })

Create:

{ email: 1 }

Frequently:

db.users.find({
    name: "Jugal",
    age: 26
})

Create:

{ name: 1, age: 1 }

Frequently:

db.orders.find({
    userId: 123,
    createdAt: ...
})

A compound index could be appropriate:

{ userId: 1, createdAt: -1 }
7. Compound index

Suppose:

db.users.createIndex({
    name: 1,
    age: 1
})

Think:

name
 ↓
 ├── Jugal
 │     ├── 22
 │     ├── 26
 │     └── 30
 │
 ├── Rahul
 │     ├── 22
 │     └── 30
 │
 └── Ravi
       └── 22

So:

{name: 1}          → ✅
{name: 1, age: 1} → ✅
{age: 1}           → generally not efficient

This is the compound-index prefix rule.

8. System-design answer

If an interviewer asks:

"How do indexes work and why do you use them?"

A strong answer is:

"An index is a separate data structure maintained by the database for one or more fields. It stores ordered index keys along with references to the corresponding documents. When a query matches an appropriate index, the database can search the index instead of scanning the entire collection, which significantly reduces read latency for large datasets. I don't index every field because indexes consume storage and add overhead to inserts, updates, and deletes. I design indexes based on actual query patterns, including compound indexes when queries commonly filter or sort on multiple fields."

Remember this architecture:
                 APPLICATION
                      │
                      ▼
                    QUERY
                      │
                      ▼
               QUERY OPTIMIZER
                  /        \
                 /          \
          INDEX AVAILABLE?   │
               │             │
              YES            NO
               │             │
               ▼             ▼
          INDEX SEARCH   COLLECTION SCAN
               │
               ▼
       DOCUMENT REFERENCE
               │
               ▼
          DOCUMENT DATA

The system-design principle is:

Index for the queries you actually run, not simply for the fields you have.

That is the key idea interviewers are looking for.




Q age is indexing and but name is not index 


The age index finds candidate documents. 
Then MongoDB checks name in the actual documents.
Your flow is correct:

Query
{
  age: 26,
  name: "Jugal"
}
       │
       ▼
   AGE INDEX
       │
       │ find age = 26
       ▼
┌───────────────┐
│ Doc 1         │
│ Doc 2         │
└───────────────┘
       │
       ▼
Go to actual documents
       │
       ├── Doc 1 → { name: "Jugal", age: 26 }
       │              ↓
       │           name = Jugal ✅
       │
       └── Doc 2 → { name: "Rahul", age: 26 }
                      ↓
                   name = Jugal ❌
       │
       ▼
Final result
       │
       ▼
Doc 1 → Jugal, 26

So think of the age index as a filtering shortcut:

AGE INDEX
   ↓
Find age = 26
   ↓
Get candidate document references
   ↓
Read actual documents
   ↓
Check name = "Jugal"
   ↓
Return matching documents
Why a compound index can be better

With:

db.users.createIndex({
  age: 1,
  name: 1
})

the index itself contains both:

age → name → document reference

26 → Jugal → Doc 1
26 → Rahul → Doc 2
30 → Aman  → Doc 3
22 → Ravi  → Doc 4

Then MongoDB can narrow the search using both age and name before fetching the document.

So:

Only age index:

age index
   ↓
age = 26
   ↓
Doc 1 + Doc 2
   ↓
check name in documents
   ↓
Doc 1 ✅

versus:

Compound index:

age + name index
      ↓
age = 26
      ↓
name = Jugal
      ↓
Doc 1

That's the core difference.