Got it 👍 — you want to update values inside an array, like changing:

"youtuber" → "youtube"
"game chang video" → "gta"

Let’s break it properly 👇

🎯 Case 1: Replace Specific Values in Array

MongoDB does NOT directly support “replace multiple matching values in one go” without using array filters or multiple updates.

✅ Method 1: Update One Value (using $set + positional operator)
db.users.updateOne(
  { name: "amit", hobbies: "youtuber" },
  { $set: { "hobbies.$": "youtube" } }
)


👉 This replaces first match only

⚠️ Problem
Only updates one occurrence
Not scalable if multiple values exist
🚀 Method 2: Update Multiple Values (Best Approach 🔥)

Use aggregation pipeline update (MongoDB 4.2+)

db.users.updateOne(
  { name: "amit" },
  [
    {
      $set: {
        hobbies: {
          $map: {
            input: "$hobbies",
            as: "h",
            in: {
              $switch: {
                branches: [
                  { case: { $eq: ["$$h", "youtuber"] }, then: "youtube" },
                  { case: { $eq: ["$$h", "game chang video"] }, then: "gta" }
                ],
                default: "$$h"
              }
            }
          }
        }
      }
    }
  ]
)

🧠 How This Works
$map → loops through array
$switch → checks condition
Replaces matching values
Keeps others unchanged
📌 Example
Before:
["coding", "youtuber", "game chang video"]

After:
["coding", "youtube", "gta"]

🔥 Interview Insight

👉 This is called "in-place array transformation"

Used in:

Data cleanup pipelines
Tag normalization systems
Search optimization
⚡ Simple Alternative (Less Efficient)

Run multiple queries:

db.users.updateOne(
  { name: "amit" },
  { $set: { "hobbies.$[elem]": "youtube" } },
  { arrayFilters: [{ elem: "youtuber" }] }
)

db.users.updateOne(
  { name: "amit" },
  { $set: { "hobbies.$[elem]": "gta" } },
  { arrayFilters: [{ elem: "game chang video" }] }
)

💥 Final Take
Approach	When to Use
$set + $	Single update
arrayFilters	Few replacements
$map + $switch	🔥 Best for multiple transformations

If you want next level 🔥
I can show:

Updating array of objects
MongoDB + Redis cache invalidation strategy
Real-world tagging system design (like YouTube/Instagram)