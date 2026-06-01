Interview-Level Understanding

Think of it as:

Users Collection
       │
       ▼
     $facet
   /    |     \
  /     |      \
data  count   avgAge
  \      |      /
   \     |     /
    ▼    ▼    ▼
   Final Result

   
Important Performance Note

If one facet is slow, the entire query is slow.

Example:

{
  $facet: {
    users: [
      { $limit: 10 }
    ],

    expensiveReport: [
      { $lookup: {...} },
      { $unwind: "$orders" },
      { $group: {...} }
    ]
  }
}

Even though users finishes quickly, MongoDB cannot return the result until expensiveReport also finishes.

Real-World Example

Admin Dashboard:

{
  $facet: {
    users: [...],
    totalUsers: [...],
    activeUsers: [...],
    topCities: [...]
  }
}

Instead of making 4 API calls:

GET /users
GET /users/count
GET /users/active
GET /users/top-cities

one aggregation returns everything.