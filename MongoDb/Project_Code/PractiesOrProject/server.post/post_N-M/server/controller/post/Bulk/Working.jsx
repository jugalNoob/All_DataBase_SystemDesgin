Yes. This response shows that your bulkWrite() successfully performed both operations. Let's understand every field.

Your Postman request:

{
  "name": "jugal",
  "email": "old@gmail.com",
  "updateEmail": "new@gmail.com"
}

Your bulkWrite() has 2 operations:

Operation 1 → insertOne
Operation 2 → updateOne
1. insertedCount: 1
"insertedCount": 1

Means MongoDB successfully inserted 1 document.

Your first operation:

{
  insertOne: {
    document: {
      name,
      email
    }
  }
}

became:

{
  "name": "jugal",
  "email": "old@gmail.com"
}

MongoDB inserted it.

insertOne
    │
    ▼
{
  name: "jugal",
  email: "old@gmail.com"
}

So:

insertedCount = 1
2. matchedCount: 1
"matchedCount": 1

Your second operation was:

{
  updateOne: {
    filter: {
      name
    },
    update: {
      $set: {
        email: updateEmail
      }
    }
  }
}

After destructuring:

name = "jugal"
updateEmail = "new@gmail.com"

MongoDB executes approximately:

updateOne(
  { name: "jugal" },
  {
    $set: {
      email: "new@gmail.com"
    }
  }
)

MongoDB found:

{
  "name": "jugal",
  "email": "old@gmail.com"
}

Therefore:

matchedCount = 1

means:

MongoDB found 1 document matching { name: "jugal" }.

3. modifiedCount: 1
"modifiedCount": 1

This is different from matchedCount.

MongoDB found the document:

matchedCount = 1

Then it actually changed it:

old@gmail.com
       ↓
new@gmail.com

Therefore:

modifiedCount = 1

Your final document becomes:

{
  "_id": "6ac6375e0685d6031ca28d2a",
  "name": "jugal",
  "email": "new@gmail.com"
}
4. deletedCount: 0
"deletedCount": 0

You didn't use deleteOne or deleteMany.

Therefore:

0 documents deleted
5. upsertedCount: 0
"upsertedCount": 0

You didn't use:

upsert: true

So MongoDB didn't create anything through an upsert.

Therefore:

upsertedCount = 0
6. upsertedIds: {}
"upsertedIds": {}

No upsert happened.

So there are no IDs to report.

7. insertedIds

You got:

"insertedIds": {
  "0": "6ac6375e0685d6031ca28d2a"
}

This is the _id MongoDB generated for your insertOne.

Your first operation:

insertOne

created:

_id = 6ac6375e0685d6031ca28d2a

The "0" means bulk operation index 0.

Remember your array:

bulkWrite([
  // index 0
  {
    insertOne: {
      ...
    }
  },

  // index 1
  {
    updateOne: {
      ...
    }
  }
]);

So:

insertedIds
     │
     └── "0"
           │
           ▼
       insertOne
       operation #0
           │
           ▼
6ac6375e0685d6031ca28d2a
Complete execution

Your request:

{
  "name": "jugal",
  "email": "old@gmail.com",
  "updateEmail": "new@gmail.com"
}
Operation 1
insertOne({
  name: "jugal",
  email: "old@gmail.com"
})

MongoDB:

INSERT
  ↓
_id: 6ac6375e0685d6031ca28d2a
name: jugal
email: old@gmail.com

Result:

insertedCount = 1
Operation 2
updateOne(
  { name: "jugal" },
  {
    $set: {
      email: "new@gmail.com"
    }
  }
)

MongoDB:

FIND
  ↓
name = jugal
  ↓
FOUND 1
  ↓
UPDATE
  ↓
old@gmail.com
       ↓
new@gmail.com

Results:

matchedCount  = 1
modifiedCount = 1
Final result
              bulkWrite()
                   │
          ┌────────┴────────┐
          │                 │
       insertOne          updateOne
          │                 │
          ▼                 ▼
       INSERT             FIND
          │              name=jugal
          ▼                 │
     1 document          FOUND 1
                            │
                            ▼
                         UPDATE
                            │
                            ▼
                    old → new email

So your response:

{
  "insertedCount": 1,
  "matchedCount": 1,
  "modifiedCount": 1,
  "deletedCount": 0,
  "upsertedCount": 0
}

basically means:

1 document was inserted, 1 document was matched by the update, and that 1 document was successfully modified. Nothing was deleted and no upsert occurred.

This is a successful bulkWrite() operation.