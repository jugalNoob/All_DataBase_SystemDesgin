11. Query name + age
db.users.find({
  name: "Jugal",
  age: 26
})

Can use:

{name: 1, age: 1}

because you're using:

name → age

✅ Very good.

12. Query only age

Now:

db.users.find({
  age: 26
})

You might think:

"I have an index containing age, so MongoDB will use it."

But your index is:

{name: 1, age: 1}

The problem is:

FIRST → name
SECOND → age

You skipped the first field.

MongoDB generally cannot efficiently use this compound index to directly seek to age = 26 the way it can when name is supplied.

So if you frequently query:

{ age: 26 }

you may want:

{ age: 1 }

as a separate index.

13. This is the most important concept

Suppose:

db.users.createIndex({
  name: 1,
  age: 1
})

Think of the index as:

name
 ↓
 ├── Jugal
 │     ├── age 22
 │     ├── age 26
 │     └── age 30
 │
 ├── Rahul
 │     ├── age 22
 │     └── age 30
 │
 └── Ravi
       └── age 22

MongoDB can quickly find:

name = Jugal

and then within that section:

age = 26

But it can't simply jump to:

age = 26

because the index is organized first by name.

14. Compare single vs compound
Single index
db.users.createIndex({
  age: 1
})

Conceptually:

AGE
22
22
26
30

Good for:

{ age: 26 }
Compound index
db.users.createIndex({
  name: 1,
  age: 1
})

Conceptually:

NAME → AGE

Jugal → 22
Jugal → 26
Jugal → 30

Rahul → 22
Rahul → 30

Ravi → 22

Good for:

{ name: "Jugal" }

and:

{ name: "Jugal", age: 26 }
15. What about email?

Suppose you frequently do:

db.users.find({
  email: "jugal@gmail.com"
})

Then an index like:

db.users.createIndex({
  email: 1
})

makes sense.

You could have:

users
 │
 ├── age index
 │
 ├── email index
 │
 └── name + age compound index

Conceptually:

                 users
                   │
       ┌───────────┼────────────┐
       ↓           ↓            ↓
   age index   email index   name+age index
16. Now use explain() to prove it

Create:

db.users.createIndex({
  age: 1
})

Then:

db.users
  .find({ age: 26 })
  .explain("executionStats")

Look for:

winningPlan
     ↓
IXSCAN

And:

executionStats
     ↓
nReturned
totalKeysExamined
totalDocsExamined
executionTimeMillis
17. Understand these numbers together

Suppose:

{
  nReturned: 10,
  totalKeysExamined: 10,
  totalDocsExamined: 10
}

Very nice.

Conceptually:

Index entries checked → 10
Documents checked     → 10
Documents returned    → 10

Suppose:

{
  nReturned: 10,
  totalKeysExamined: 100000,
  totalDocsExamined: 10
}

This means MongoDB examined many index entries but fetched only 10 documents.

That's different from scanning 100,000 full documents.

Suppose:

{
  nReturned: 10,
  totalDocsExamined: 100000
}

That's a warning sign.

100,000 documents examined
        ↓
only 10 returned

Potentially inefficient query/index design.

18. Compound index + explain()

Create:

db.users.createIndex({
  name: 1,
  age: 1
})

Then:

db.users
  .find({
    name: "Jugal",
    age: 26
  })
  .explain("executionStats")

The plan can look conceptually like:

IXSCAN
  ↓
name = Jugal
  ↓
age = 26
  ↓
FETCH
  ↓
Document

You may see stages such as:

IXSCAN
FETCH
IXSCAN

MongoDB scans the index.

FETCH

MongoDB goes from the index entry to the actual document when it needs fields that aren't already available from the index.

19. Advanced: Covered Query

Here's an interesting case.

Suppose:

db.users.createIndex({
  name: 1,
  age: 1
})

And query:

db.users.find(
  { name: "Jugal" },
  { _id: 0, name: 1, age: 1 }
)

The query needs:

name
age

And your index already contains:

name
age

So MongoDB may be able to answer the query using only the index without fetching the full documents.

This is called a covered query.

Conceptually:

Query
 ↓
Index
 ↓
name + age
 ↓
Result

instead of:

Query
 ↓
Index
 ↓
FETCH document
 ↓
Result

In explain(), you may see:

totalDocsExamined: 0

That's a useful signal for a covered query.

20. One more important thing: index order

These are not equivalent:

{ name: 1, age: 1 }

and:

{ age: 1, name: 1 }

They organize the index differently.

Index A
{ name: 1, age: 1 }

Good for:

{ name: "Jugal" }

and:

{ name: "Jugal", age: 26 }
Index B
{ age: 1, name: 1 }

Good for:

{ age: 26 }

and:

{ age: 26, name: "Jugal" }

Because the first field is different.