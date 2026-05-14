🧠 MongoDB Array Expression Operators (Pro Version)

👉 These operators are used inside aggregation pipeline (mostly in $project, $addFields)

📌 Final Clean Table

| Operator        | Meaning                 | When to Use          | Example                                       |
| --------------- | ----------------------- | -------------------- | --------------------------------------------- |
| `$isArray`      | Check if value is array | Data validation      | `{ $isArray: "$tags" }`                       |
| `$size`         | Count elements in array | Analytics / counts   | `{ $size: "$tags" }`                          |
| `$arrayElemAt`  | Get element by index    | Access specific item | `{ $arrayElemAt: ["$tags", 2] }`              |
| `$concatArrays` | Merge arrays            | Combine data         | `{ $concatArrays: ["$tags", "$categories"] }` |
| `$reverseArray` | Reverse array order     | UI / ordering        | `{ $reverseArray: "$tags" }`                  |


🚀 Real Aggregation Examples (VERY IMPORTANT)
✅ 1. $isArray (Data Validation)
db.users.aggregate([
  {
    $project: {
      name: 1,
      isTagsArray: { $isArray: "$tags" }
    }
  }
]);


👉 Output:

{ name: "Jugal", isTagsArray: true }

✅ 2. $size (Count Items)
db.users.aggregate([
  {
    $project: {
      name: 1,
      totalTags: { $size: "$tags" }
    }
  }
]);

⚠️ Important:

👉 If tags is null → ERROR ❌

✅ Fix:

{ $size: { $ifNull: ["$tags", []] } }

✅ 3. $arrayElemAt (Access Index)
db.users.aggregate([
  {
    $project: {
      firstTag: { $arrayElemAt: ["$tags", 0] },
      lastTag: { $arrayElemAt: ["$tags", -1] }
    }
  }
]);

✅ 4. $concatArrays (Merge Arrays)
db.users.aggregate([
  {
    $project: {
      allTags: {
        $concatArrays: ["$tags", "$categories"]
      }
    }
  }
]);

⚠️ Important:

👉 If one array is null → ERROR

✅ Fix:

$concatArrays: [
  { $ifNull: ["$tags", []] },
  { $ifNull: ["$categories", []] }
]

✅ 5. $reverseArray (Reverse Order)
db.users.aggregate([
  {
    $project: {
      reversedTags: { $reverseArray: "$tags" }
    }
  }
]);

🔥 Real-World Use Cases
🛒 E-commerce
// Combine product tags + categories
$concatArrays

📊 Analytics
// Count user interests
$size

📱 UI Optimization
// Show latest items first
$reverseArray

🧠 Data Safety
// Check before processing
$isArray

⚡ Performance Notes (Interview Gold)
❌ These DO NOT use indexes

$size

$arrayElemAt

$reverseArray

👉 They work after data is fetched

✅ Optimize like this:
{ $match: { country: "IN" } } // first
{ $project: { ...array ops } }

🎯 Interview Questions from This

👉 Q1: Difference between $size (query) vs $size (aggregation)?
👉 Q2: Why $ifNull is important in arrays?
👉 Q3: Can $arrayElemAt use index?
👉 Q4: How to handle null arrays safely?

🧠 Memory Trick

👉

$isArray → check

$size → count

$arrayElemAt → get

$concatArrays → merge

$reverseArray → reverse

🚀 If you want next level