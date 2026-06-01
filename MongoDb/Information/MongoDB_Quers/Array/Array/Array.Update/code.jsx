MongoDB provides many ways to update arrays.

Sample Document
{
  _id: 1,
  name: "Jugal",
  hobbies: ["coding", "redis"]
}
1️⃣ $push → Add One Value

Adds value to array.



db.users.updateOne(
  { name: "Jugal" },
  {
    $push: {
      hobbies: "kafka"
    }
  }
)
Before
["coding", "redis"]
After
["coding", "redis", "kafka"]




2️⃣ $push + $each → Add Multiple Values

db.users.updateOne(
  { name: "Jugal" },
  {
    $push: {
      hobbies: {
        $each: ["nodejs", "mongodb"]
      }
    }
  }
)
Result
["coding", "redis", "nodejs", "mongodb"]


3️⃣ $addToSet → Prevent Duplicate

Only adds if value does NOT exist.

db.users.updateOne(
  { name: "Jugal" },
  {
    $addToSet: {
      hobbies: "redis"
    }
  }
)

If "redis" already exists → nothing added.



4️⃣ $addToSet + $each

db.users.updateOne(
  { name: "Jugal" },
  {
    $addToSet: {
      hobbies: {
        $each: ["kafka", "redis"]
      }
    }
  }
)

Only unique values inserted.

5️⃣ $pull → Remove Value


db.users.updateOne(
  { name: "Jugal" },
  {
    $pull: {
      hobbies: "redis"
    }
  }
)
Before
["coding", "redis", "kafka"]
After
["coding", "kafka"]


6️⃣ $pop → Remove First or Last
Remove last item
db.users.updateOne(
  { name: "Jugal" },
  {
    $pop: {
      hobbies: 1
    }
  }
)
Remove first item




db.users.updateOne(
  { name: "Jugal" },
  {
    $pop: {
      hobbies: -1
    }
  }
)
7️⃣ Update Specific Index


db.users.updateOne(
  { name: "Jugal" },
  {
    $set: {
      "hobbies.0": "backend"
    }
  }
)
Before
["coding", "redis"]
After
["backend", "redis"]


8️⃣ Positional Operator $

Update matched array element.

Document
{
  name: "Jugal",
  skills: [
    { name: "node", level: 1 },
    { name: "redis", level: 2 }
  ]
}
Query
db.users.updateOne(
  { "skills.name": "redis" },
  {
    $set: {
      "skills.$.level": 5
    }
  }
)
Result
[
  { name: "node", level: 1 },
  { name: "redis", level: 5 }
]
9️⃣ $[] → Update ALL Elements
db.users.updateOne(
  {},
  {
    $set: {
      "scores.$[]": 100
    }
  }
)
Before
[10, 20, 30]
After
[100, 100, 100]


🔟 arrayFilters

Advanced selective update.

db.users.updateOne(
  {},
  {
    $set: {
      "skills.$[item].level": 10
    }
  },
  {
    arrayFilters: [
      { "item.name": "redis" }
    ]
  }
)

Only updates matched array objects.

Real Backend Examples
Notification System
$push

Add new notification.

User Roles
$addToSet

Prevent duplicate roles.

Chat Application
$push

Add new message to messages array.

Permission System
$pull

Remove blocked permission.

Internal Working

MongoDB arrays are BSON arrays:

[
  "coding",
  "redis"
]

Stored internally like:

0 -> coding
1 -> redis

MongoDB updates:

document in memory
rewrites BSON
updates indexes if needed
Important Interview Point
$push vs $addToSet


| Operator    | Duplicate Allowed |
| ----------- | ----------------- |
| `$push`     | ✅ Yes             |
| `$addToSet` | ❌ No              |



Common Production Problem

Large arrays become slow.

Example:

messages: [100k items]

Problems:

document growth
RAM usage
BSON limit (16MB)
rewrite cost

So production systems often:

split collections
paginate messages
avoid huge arrays