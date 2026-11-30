
:: Create Index ::::::::::::

db.manapis.createIndex({name:1})

db.manapis.createIndex({name:1 , age:1})


::  2 . getIndex How to Use 

db.manapis.createIndex({name:1 , age:1})
[
  { v: 2, key: { _id: 1 }, name: '_id_' },
  { v: 2, key: { age: 1 }, name: 'age_1' },
  { v: 2, key: { name: 1 }, name: 'name_1' },
  { v: 2, key: { name: 1, age: 1 }, name: 'name_1_age_1' }
]



db.manapis.getIndexKeys() //See key Only Explain 

[ { _id: 1 }, { age: 1 }, { name: 1 }, { name: 1, age: 1 } ]



db.manapis.getIndexSpecs()

:: 3 Drop Index ::::::

db.manapis.dropIndex('age_1')

db.manapis.dropIndexes()  mongodb indexing 

Yes 👍 What you wrote covers the basic MongoDB indexing operations. Let me organize it into a simple indexing guide, including create → check → explain → drop → compound indexes.

MongoDB Indexing

An index helps MongoDB find documents faster without scanning the entire collection.

Without an index:

Query
  ↓
MongoDB
  ↓
Collection Scan
  ↓
Document 1
Document 2
Document 3
...
Document 1,000,000

With an index:

Query
  ↓
Index
  ↓
Matching documents
  ↓
MongoDB documents
1. Create an index
Single-field index
db.manapis.createIndex({ name: 1 })

1 means ascending.

{ name: 1 }

Descending:

db.manapis.createIndex({ name: -1 })
2. Compound index

You already did this:

db.manapis.createIndex({
  name: 1,
  age: 1
})

This creates:

name + age

index.

MongoDB gives it a name similar to:

name_1_age_1
3. See indexes
getIndexes()
db.manapis.getIndexes()

Example:

[
  {
    v: 2,
    key: { _id: 1 },
    name: "_id_"
  },
  {
    v: 2,
    key: { age: 1 },
    name: "age_1"
  },
  {
    v: 2,
    key: { name: 1 },
    name: "name_1"
  },
  {
    v: 2,
    key: { name: 1, age: 1 },
    name: "name_1_age_1"
  }
]
getIndexKeys()

If your MongoDB version supports this helper:

db.manapis.getIndexKeys()

Result:

[
  { _id: 1 },
  { age: 1 },
  { name: 1 },
  { name: 1, age: 1 }
]

This shows only the index key patterns.

getIndexSpecs()
db.manapis.getIndexSpecs()

This gives more information about the indexes/specifications.

4. Drop one index

You have:

db.manapis.dropIndex("age_1")

This removes:

{ age: 1 }

index.

Then check:

db.manapis.getIndexes()
5. Drop all removable indexes
db.manapis.dropIndexes()

This removes indexes other than the mandatory _id index.

So:

Before

_id_
age_1
name_1
name_1_age_1

After:

_id_

The _id index cannot be removed.

6. Give your index a custom name

Instead of:

db.manapis.createIndex({
  name: 1,
  age: 1
})

you can specify:

db.manapis.createIndex(
  {
    name: 1,
    age: 1
  },
  {
    name: "user_name_age_idx"
  }
)

Then:

db.manapis.getIndexes()

will show:

{
  key: {
    name: 1,
    age: 1
  },
  name: "user_name_age_idx"
}

And you can remove it easily:

db.manapis.dropIndex("user_name_age_idx")