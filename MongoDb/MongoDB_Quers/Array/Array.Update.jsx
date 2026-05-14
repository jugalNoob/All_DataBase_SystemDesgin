🧺 5. ARRAY UPDATE OPERATIONS


| Operator    | Action                                 |
| ----------- | -------------------------------------- |
| `$push`     | Add new item(s) to array               |
| `$addToSet` | Add only if not already present        |
| `$pull`     | Remove values from array               |
| `$pop`      | Remove first (-1) or last (+1) element |
| `$each`     | Push multiple values                   |
 


db.users.updateOne({ name: "amit" }, { $push: { hobbies: { $each: ["youtuber", "movies"] } } })
db.users.updateOne({ name: "amit" }, { $addToSet: { hobbies: { $each: ["youtuber", "movies"] } } })
db.users.updateOne({ name: "amit" }, { $pull: { hobbies: { $in: ["youtuber", "movies"] } } })
db.users.updateOne({ name: "amit" }, { $pop: { hobbies: 1 } }) // Last




🤔 Your Doubt

$push already adds multiple elements using $each
Then why do we need $addToSet?

🔥 Core Difference (VERY IMPORTANT)


| Operator    | Behavior                                        |
| ----------- | ----------------------------------------------- |
| `$push`     | ✅ Adds elements **even if duplicates exist**    |
| `$addToSet` | ✅ Adds elements **ONLY if not already present** |


📌 Example
Initial Document
{
  "name": "amit",
  "hobbies": ["coding", "movies"]
}

1️⃣ Using $push
db.users.updateOne(
  { name: "amit" },
  { $push: { hobbies: { $each: ["movies", "youtuber"] } } }
)

Result ❌ (Duplicates allowed)
["coding", "movies", "movies", "youtuber"]


👉 "movies" got duplicated

2️⃣ Using $addToSet
db.users.updateOne(
  { name: "amit" },
  { $addToSet: { hobbies: { $each: ["movies", "youtuber"] } } }
)

Result ✅ (Unique values only)
["coding", "movies", "youtuber"]


👉 "movies" NOT duplicated

🧠 So WHY $addToSet?

Because in real-world systems, you often need uniqueness

🚀 Real-world Use Cases
✅ $push (Duplicates allowed)
Chat messages
Notifications
Logs/events (Kafka-style append)

👉 Order matters + duplicates allowed

✅ $addToSet (Unique values only)
User skills (node, kafka)
Tags / categories
Followers list

👉 No duplicates allowed

⚡ Advanced Insight (Interview Level)

👉 $addToSet is like:

array = [...new Set(array)]


👉 $push is like:

array.push(value)

🔥 Important Catch

Even $addToSet:

Checks exact match
For objects → {a:1} ≠ {a:1} (different reference)
🧺 Your $pop Question
{ $pop: { hobbies: 1 } }  // removes LAST
{ $pop: { hobbies: -1 } } // removes FIRST


👉 Used for:

Queue (FIFO)
Stack (LIFO)
💥 Final Interview Answer (One Line)

Use $push when duplicates are allowed, and $addToSet when you need uniqueness in arrays.