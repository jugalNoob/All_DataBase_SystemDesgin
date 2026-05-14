// utils/queryBuilder.js

export const buildStudentQuery = (queryParams) => {
  const {
    name,
    country,
    email,
    bio,
    bloodGroup,
    age,
    age_gte,
    age_lte,
    price,
    price_gte,
    price_lte,

    ones,
    twos,
  } = queryParams;

  const query = {};



  if(name){
    name.queries={ $regex: name, $options: "i" }
  }

    // 🔹 Hobbies (Multi search)
  if (age_lte && age_gte) {
    query.age = { $in: [ones, twos]  , {name:1 , age:1 , _id:0}};
  }



}


3️⃣ Why Not $in for Ranges

$in checks for exact matches in an array:

{ age: { $in: [20, 21, 22] } } // works only if age equals 20, 21, or 22

db.manapis.find(
  { age: { $lt: 25 } }, // filter/query
  { name: 1, age: 1, _id: 0 } // projection (optional)
).limit(5)



db.manapis.find(
    {}
    ,{name:1 , _id:0}
)


db.manapis.find(
  { age: { $lt: 25 } },
  { age: 1, _id: 0 }
).explain("executionStats")




db.manapis.find({ name: /^i/i }).limit(2)


db.manapis.find({ name: /^i/i },{age:{$lt:20}})




db.manapis.find({
  $or: [
    { age: { $lt: 20 } },
    { age: { $gt: 24 } }
  ]
})



db.manapis.find(
  {
    $or: [
      { age: { $lt: 20 } },
      { age: { $gt: 24 } }
    ]
  },
  { name: 1, age: 1, _id: 0 }
).limit(5)




db.manapis.find(
  {
    $and: [
      { age: { $lt: 20 } },
      { age: { $gt: 24 } }
    ]
  },
  { name: 1, age: 1, _id: 0 }
).limit(5)







1️⃣ Basic Find Queries (with projection & limit)
// Get only name and age, limit 5
db.manapis.find(
  { age: { $lt: 25 } },
  { name: 1, age: 1, _id: 0 }
).limit(5)

// Get all names only
db.manapis.find(
  {},
  { name: 1, _id: 0 }
)


✅ Useful for listing users, dropdowns, or summary views.

2️⃣ Regex / Pattern Queries
// Name starts with 'i' (case-insensitive)
db.manapis.find({ name: /^i/i }).limit(2)

// Names containing 'an'
db.manapis.find({ name: /an/i })


✅ Useful for search bars, auto-complete, or filtering.

3️⃣ Logical Operators
// OR condition
db.manapis.find({
  $or: [
    { age: { $lt: 20 } },
    { age: { $gt: 24 } }
  ]
})

// AND condition (note: intersection)
db.manapis.find({
  $and: [
    { age: { $gte: 18 } },
    { age: { $lte: 24 } }
  ]
})


✅ For complex filters in dashboards or reporting.

4️⃣ Projection & Limit with Logical Operators
db.manapis.find(
  {
    $or: [
      { age: { $lt: 20 } },
      { age: { $gt: 24 } }
    ]
  },
  { name: 1, age: 1, _id: 0 }
).limit(5)


✅ Produces clean output with only required fields.

5️⃣ Sorting & Pagination
// Sort by age descending, limit + skip for pagination
db.manapis.find({}, { name: 1, age: 1, _id: 0 })
       .sort({ age: -1 })
       .skip(10)  // skip first 10 results
       .limit(5)


✅ Useful for pagination, leaderboard, or top-N queries.

6️⃣ Aggregation Pipeline (Advanced Queries)
// Group by age and count users
db.manapis.aggregate([
  { $match: { age: { $gte: 18 } } },
  { $group: { _id: "$age", totalUsers: { $sum: 1 } } },
  { $sort: { totalUsers: -1 } },
  { $limit: 5 }
])

// Add computed field
db.manapis.aggregate([
  { $match: { age: { $gte: 18 } } },
  { $project: { name: 1, age: 1, isAdult: { $cond: [ { $gte: ["$age", 18] }, true, false ] } } }
])


✅ Use aggregation for analytics, computed fields, and reporting dashboards.

7️⃣ Array / Nested Queries
// Example if user has tags array
db.manapis.find({ tags: { $in: ["premium", "vip"] } })
db.manapis.find({ "address.city": "London" })  // nested object query

// Match multiple conditions inside array
db.manapis.find({ skills: { $all: ["nodejs", "mongodb"] } })


✅ Useful for product catalogs, user profiles, chat systems, or filtering on nested objects.

8️⃣ Using Indexes Efficiently

Always create indexes on fields used in queries, especially for $lt, $gt, $or, $and, or $regex.

Example:

db.manapis.createIndex({ age: 1 })
db.manapis.createIndex({ name: 1 })
db.manapis.createIndex({ "tags": 1 })  // array index
db.manapis.createIndex({ age: 1, name: 1 }) // compound for complex queries


Use .explain("executionStats") to verify IXSCAN vs COLLSCAN:

db.manapis.find({ age: { $lt: 25 } }, { name: 1 }).explain("executionStats")

9️⃣ Full Example: Advanced Query for Project
// Get active users under 25 OR VIPs, sorted by age, include only name & age, skip first 10 for pagination
db.manapis.find(
  {
    $or: [
      { age: { $lt: 25 } },
      { tags: "VIP" }
    ],
    status: "active"
  },
  { name: 1, age: 1, _id: 0 }
)
.sort({ age: 1 })
.skip(10)
.limit(10)


Combines filter, projection, logical OR, sort, skip/limit

Fully production-ready for dashboards, reports, or APIs.