Your query is incomplete 👍

You wrote:

db["lives"].updateMany({ value: 19 })


❌ updateMany() requires two arguments:

updateMany(filter, update, options)

✅ Correct Syntax
If you want to update documents where value = 19

Example: change value to 25

db.lives.updateMany(
  { value: 19 },        // filter
  { $set: { value: 25 } }  // update operator
)

🧠 Important Rule

You must use update operators like:

$set

$inc

$push

$unset

$rename

$mul

Otherwise MongoDB will replace the whole document (in updateOne() without operators).

🔥 More Examples

1️⃣ Increase value by 1


db.lives.updateMany(
  { value: 19 },
  { $inc: { value: 1 } }
)

2️⃣ Add a new fiel


db.lives.updateMany(
  { value: 19 },
  { $set: { status: "active" } }
)

3️⃣ Remove a field

db.lives.updateMany(
  { value: 19 },
  { $unset: { status: "" } }
)

🔎 Check Result

After update:

db.lives.find({ value: 25 })

🚀 Performance Tip

If you frequently update using:

{ value: 19 }


Create an index:

db.lives.createIndex({ value: 1 })


Then check performance:

db.lives.updateMany(
  { value: 19 },
  { $set: { value: 25 } }
).explain("executionStats")


Look for:

IXSCAN


If you see COLLSCAN, index is not used.


:::2::Multi

db.manapis.updateOne({price:69} , {$mul:{price:2}})

:::---::: INC

db.manapis.updateOne({price:138} , {$inc:{price:2}})



::--::Remove Field :::::::::::::::::


| `$unset`       | Remove field                        | `{ $unset: { age: "" } }` 


db.users.updateOne(
  { email: user.email },
  {
    $set: {
      lastLogin: new Date()
    },
    $setOnInsert: {
      name: user.name,
      age: user.age,
      createdAt: new Date()
    }
  },
  { upsert: true }
)


db.users.updateOne(
  { email: "john@gmail.com" },
  {
    $set: { name: "John" },
    $setOnInsert: {
      age: 25,
      createdAt: new Date()
    }
  },
  { upsert: true }
)
Case 1: User does NOT exist

MongoDB inserts a new document:

{
  _id: ObjectId("..."),
  email: "john@gmail.com",
  name: "John",
  age: 25,
  createdAt: ISODate("2026-05-31")
}

$setOnInsert fields (age, createdAt) are added because a new document was inserted.




:::--::::

