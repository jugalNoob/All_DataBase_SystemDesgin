db.manapis.aggregate([
  {
    $project: {
      isArrayCheck: { $isArray: "$hobbies" }
    }
  }
])



🚀 Use Case
Validate schema before processing
Avoid runtime errors in pipelines


📏 2. $size → Count elements
✅ Example
db.manapis.aggregate([
  {
    $project: {
      totalHobbies: { $size: "$hobbies" }
    }
  }
])

⚠️ Important

👉 If field is not an array → error


⚠️ Important

👉 If field is not an array → error

✅ Safe Version (Production)
{
  $project: {
    totalHobbies: {
      $cond: [
        { $isArray: "$hobbies" },
        { $size: "$hobbies" },
        0
      ]
    }
  }
}

db.manapis.aggregate([{$project:{fullname:{$cond:[{$isArray:'$hobbies'} , {$size:'$hobbies'},0]}}}])


🎯 3. $arrayElemAt → Get element by index
✅ Example
db.manapis.aggregate([
  {
    $project: {
      firstHobby: { $arrayElemAt: ["$hobbies", 0] },
      lastHobby: { $arrayElemAt: ["$hobbies", -1] }
    }
  }
])

📊 Output
{
  firstHobby: "cricket",
  lastHobby: "coding"
}



🔗 4. $concatArrays → Merge arrays
✅ Example
db.manapis.aggregate([
  {
    $project: {
      allTags: {
        $concatArrays: ["$hobbies", "$skills"]
      }
    }
  }
])

📊 Output
["cricket", "music", "coding", "nodejs", "mongodb"]





🔄 5. $reverseArray → Reverse order
✅ Example
db.manapis.aggregate([
  {
    $project: {
      reversed: { $reverseArray: "$hobbies" }
    }
  }
])

🔥 6. Combine Everything (Production-Level Pipeline)
db.manapis.aggregate([
  {
    $project: {
      safeHobbiesCount: {
        $cond: [
          { $isArray: "$hobbies" },
          { $size: "$hobbies" },
          0
        ]
      },
      firstHobby: {
        $arrayElemAt: ["$hobbies", 0]
      },
      merged: {
        $concatArrays: [
          { $ifNull: ["$hobbies", []] },
          { $ifNull: ["$skills", []] }
        ]
      },
      reversed: {
        $reverseArray: {
          $ifNull: ["$hobbies", []]
        }
      }
    }
  }
])

⚡ 7. ASCII Flow (Interview Gold)
Input:
hobbies = ["a","b","c"]

$isArray → true
$size → 3
$arrayElemAt → "a"
$reverseArray → ["c","b","a"]
$concatArrays → ["a","b","c","x","y"]

🎯 8. When to Use (Real System Design)

In your Node.js + Redis + Kafka system:

✅ Use in MongoDB when:
Transforming API response
Preprocessing analytics data
Cleaning data before sending to Kafka
❌ Avoid when:
Simple logic → do in Node.js
Very large arrays → memory heavy