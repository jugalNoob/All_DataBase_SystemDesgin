1. First understand your collection

Suppose your users collection contains:

[
  {
    _id: 1,
    name: "Jugal",
    email: "jugal@gmail.com",
    age: 26
  },
  {
    _id: 2,
    name: "Rahul",
    email: "rahul@gmail.com",
    age: 22
  },
  {
    _id: 3,
    name: "Aman",
    email: "aman@gmail.com",
    age: 30
  },
  {
    _id: 4,
    name: "Ravi",
    email: "ravi@gmail.com",
    age: 22
  }
]

Think:

users collection
│
├── Document 1 → name + email + age
├── Document 2 → name + email + age
├── Document 3 → name + email + age
└── Document 4 → name + email + age

Now let's create an index.

2. Single-field index: age

You create:

db.users.createIndex({ age: 1 })

This creates a separate index structure.

Conceptually:

              AGE INDEX
        ┌──────────────────┐
        │ age → document   │
        ├──────────────────┤
        │ 22 → Document 2  │
        │ 22 → Document 4  │
        │ 26 → Document 1  │
        │ 30 → Document 3  │
        └──────────────────┘

Notice:

22
22
26
30

The index is organized by age ascending.

The index doesn't normally contain the complete documents.

It contains approximately:

index key + pointer/reference to document

Conceptually:

22 → location of document 2
22 → location of document 4
26 → location of document 1
30 → location of document 3


3. Now you search by age

Query:

db.users.find({ age: 22 })

MongoDB can do:

Query
  ↓
age = 22
  ↓
AGE INDEX
  ↓
Find 22
  ↓
Document 2
Document 4
  ↓
Return documents

Instead of:

Collection Scan

Document 1 → age 26 ❌
Document 2 → age 22 ✅
Document 3 → age 30 ❌
Document 4 → age 22 ✅

With millions of documents, an index can 
avoid examining the whole collection.





4. What does explain() show?

Run:

db.users
  .find({ age: 22 })
  .explain("executionStats")

You might see something conceptually like:

{
  executionStats: {
    nReturned: 2,
    totalKeysExamined: 2,
    totalDocsExamined: 2
  }
}

And the winning plan may contain:

{
  stage: "IXSCAN"
}

Meaning:

IXSCAN
 ↓
Index Scan
 ↓
MongoDB used the age index





5. What if there is NO age index?

Remove it:

db.users.dropIndex({ age: 1 })

Then:

db.users
  .find({ age: 22 })
  .explain("executionStats")

You may see:

{
  winningPlan: {
    stage: "COLLSCAN"
  }
}

Meaning:

COLLSCAN
 ↓
Collection Scan
 ↓
MongoDB checks documents

Conceptually:

Document 1 → check age
Document 2 → check age
Document 3 → check age
Document 4 → check age
...



6. Now the important part: Compound Index

Suppose you frequently query:

db.users.find({
  name: "Jugal",
  age: 26
})

You can create:

db.users.createIndex({
  name: 1,
  age: 1
})

This is a compound index.

It indexes multiple fields together.

7. How does compound index look?

Suppose:

name     age
----------------
Jugal    26
Jugal    30
Rahul    22
Rahul    30
Ravi     22

Conceptually, the index is organized like:

NAME + AGE INDEX

Jugal → 26
Jugal → 30

Rahul → 22
Rahul → 30

Ravi  → 22

The important thing is:

MongoDB primarily orders the index by
 the first field, then by the second field within 
 the same first-field value.

So:

{ name: 1, age: 1 }

means:

1st → name ASC
2nd → age ASC within name


8. Query both fields

Now:

db.users.find({
  name: "Jugal",
  age: 26
})

MongoDB can use:

NAME + AGE INDEX
       ↓
name = Jugal
       ↓
age = 26
       ↓
Document

This is a very good use of:

{ name: 1, age: 1 }


9. The most important compound-index rule

Suppose your index is:

{ name: 1, age: 1 }

Think:

FIRST FIELD
    ↓
  name
    ↓
SECOND FIELD
    ↓
  age

The first field matters a lot.

This is called the prefix of the compound index.

10. Query only name
db.users.find({
  name: "Jugal"
})

Can use:

{name: 1, age: 1}

because name is the first field.

Index
 ↓
name = Jugal
 ↓
matching documents

✅ Good.