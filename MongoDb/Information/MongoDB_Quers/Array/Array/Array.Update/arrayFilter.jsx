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
