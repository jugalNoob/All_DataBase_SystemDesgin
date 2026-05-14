Perfect 🔥 — now we convert your aggregation questions → real project pipelines (Node.js + MongoDB)
This is exactly how backend APIs are built in production 🚀

🏗️ 1. Project Setup Idea

👉 Assume collections:

// users
{
  _id,
  name,
  age,
  country,
  createdAt
}

// orders
{
  _id,
  userId,
  amount,
  status
}

🚀 2. Real Pipelines (Production Style)
✅ 1. Count Users per Country

👉 Use case: dashboard / analytics

export const usersByCountry = () => [
  {
    $group: {
      _id: "$country",
      totalUsers: { $sum: 1 }
    }
  },
  {
    $sort: { totalUsers: -1 }
  }
];

✅ 2. Top 5 Oldest Users

👉 Use case: leaderboard / filtering

export const topUsersByAge = () => [
  { $sort: { age: -1 } },
  { $limit: 5 }
];

✅ 3. Filter + Pagination (MOST IMPORTANT 🔥)

👉 Real API (used everywhere)

export const filterUsers = (country, lastId) => [
  {
    $match: {
      country,
      _id: { $lt: lastId } // cursor pagination
    }
  },
  {
    $sort: { _id: -1 }
  },
  {
    $limit: 10
  }
];

✅ 4. Join Users + Orders ($lookup)

👉 Use case: user profile with orders

export const userWithOrders = () => [
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
    }
  }
];

✅ 5. Total Order Amount per User

👉 Use case: revenue analytics

export const totalSpentByUser = () => [
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
    }
  },
  {
    $unwind: "$orders"
  },
  {
    $group: {
      _id: "$_id",
      totalAmount: { $sum: "$orders.amount" }
    }
  }
];

✅ 6. Average Age per Country

👉 Use case: demographic analytics

export const avgAgeByCountry = () => [
  {
    $group: {
      _id: "$country",
      avgAge: { $avg: "$age" }
    }
  }
];

✅ 7. Multi-Analytics using $facet (VERY POWERFUL 🔥)

👉 One API → multiple results

export const dashboardStats = () => [
  {
    $facet: {
      totalUsers: [
        { $count: "count" }
      ],
      avgAge: [
        {
          $group: {
            _id: null,
            avg: { $avg: "$age" }
          }
        }
      ],
      topCountries: [
        {
          $group: {
            _id: "$country",
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1 } },
        { $limit: 5 }
      ]
    }
  }
];

✅ 8. Flatten Array ($unwind)

👉 Example: hobbies array

export const unwindHobbies = () => [
  { $unwind: "$hobbies" }
];

🚀 3. Use in Node.js API
app.get("/users/country-stats", async (req, res) => {
  const data = await User.aggregate(usersByCountry());
  res.json(data);
});

⚡ 4. Performance Optimization (VERY IMPORTANT)
✅ Always use $match first
{ $match: { country: "IN" } }

✅ Index required


| Query       | Index                     |
| ----------- | ------------------------- |
| filterUsers | `{ country: 1, _id: -1 }` |
| lookup      | `{ userId: 1 }` (orders)  |
| sort        | `{ createdAt: -1 }`       |


❌ Avoid
$lookup without index ❌
$unwind huge arrays ❌
$group without match ❌

🧠 5. Real System Mapping

| Feature   | Pipeline                  |
| --------- | ------------------------- |
| Dashboard | `$group + $facet`         |
| Feed      | `$match + $sort + $limit` |
| Profile   | `$lookup`                 |
| Analytics | `$group + $avg`           |

🎯 6. Interview Answer

If asked:

👉 “How do you use aggregation in real projects?”

Say:

“I use aggregation pipelines for analytics, joins using $lookup, pagination using $match and $sort, and dashboards using $facet, while optimizing performance with proper indexing and early filtering.”
