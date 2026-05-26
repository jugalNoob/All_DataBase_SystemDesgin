🔥 1. $match → Filtering (ALWAYS FIRST)
✅ Use when:
You want to filter data (like WHERE in SQL)
{ $match: { age: { $gt: 25 } } }

🧠 Real use:
APIs (search, filters)
Reduce data early (performance)

👉 Rule: Always put $match at top (uses index)



🔥 2. $project → Shape / Transform Data
✅ Use when:
Select fields
Rename fields
Create computed fields


{ 
  $project: { 
    name: 1, 
    age: 1, 
    isAdult: { $gt: ["$age", 18] } 
  } 
}

🧠 Real use:
Hide sensitive data (password)
Format API response





🔥 3. $group → Aggregation (like GROUP BY)
✅ Use when:
Count, sum, avg, min, max
Group data
{
  $group: {
    _id: "$age",
    count: { $sum: 1 }
  }
}

🧠 Real use:
Analytics (users per age)
Reports
Dashboard stats



🔥 4. $bucket → Fixed Range Grouping
✅ Use when:
You know ranges
{
  $bucket: {
    groupBy: "$age",
    boundaries: [0, 18, 30, 50],
    default: "other",
    output: { count: { $sum: 1 } }
  }
}

🧠 Real use:
Age groups
Salary ranges
Histogram charts


🔥 5. $bucketAuto → Dynamic Buckets
✅ Use when:
You DON’T know ranges
{ $bucketAuto: { groupBy: "$age", buckets: 3 } }

🧠 Real use:
Data analysis
ML preprocessing



🔥 5. $bucketAuto → Dynamic Buckets
✅ Use when:
You DON’T know ranges
{ $bucketAuto: { groupBy: "$age", buckets: 3 } }

🧠 Real use:
Data analysis
ML preprocessing



🔥 7. $lookup → Join Collections
✅ Use when:
Combine collections (like JOIN)
{
  $lookup: {
    from: "orders",
    localField: "_id",
    foreignField: "userId",
    as: "orders"
  }
}

🧠 Real use:
User + Orders
Product + Reviews

👉 ⚠️ Avoid heavy joins in high-scale APIs

🔥 8. $sort → Sorting
✅ Use when:
Order data
{ $sort: { age: 1 } }

🧠 Real use:
Pagination
Ranking systems
🔥 9. $skip + $limit → Pagination
✅ Use when:
Page-based pagination
{ $skip: 0 },
{ $limit: 10 }


👉 ⚠️ Avoid large skip (performance issue)

🔥 10. $map → Transform Arrays
✅ Use when:
Modify array elements
{
  $project: {
    scores: {
      $map: {
        input: "$scores",
        as: "s",
        in: { $multiply: ["$$s", 2] }
      }
    }
  }
}

🧠 Real use:
Data transformation
Nested structures
🔥 11. $unwind → Flatten Arrays
✅ Use when:
Break array into documents
{ $unwind: "$orders" }

🧠 Real use:
One order per row
Analytics
🔥 12. $addFields → Add New Fields
{ $addFields: { fullName: { $concat: ["$first", " ", "$last"] } } }

🚀 Real API Pipeline Example (Production Style)

db.users.aggregate([
  { $match: { status: "active" } },      // filter
  { $lookup: {                           // join
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
  }},
  { $unwind: "$orders" },                // flatten
  { $group: {                            // aggregate
      _id: "$_id",
      totalSpent: { $sum: "$orders.amount" }
  }},
  { $sort: { totalSpent: -1 } },         // ranking
  { $limit: 10 },                        // top users
  { $project: { totalSpent: 1 } }        // clean output
])

🧠 Easy Memory Trick



| Stage      | Think            |
| ---------- | ---------------- |
| `$match`   | Filter           |
| `$project` | Shape            |
| `$group`   | Aggregate        |
| `$bucket`  | Range grouping   |
| `$lookup`  | Join             |
| `$facet`   | Multiple results |
| `$map`     | Transform array  |



🔥 Final Interview One-Liner

👉
“Use $match for filtering, $project for shaping, $group for aggregation, $lookup for joins, and $facet when multiple results like pagination + count are needed in one query.”