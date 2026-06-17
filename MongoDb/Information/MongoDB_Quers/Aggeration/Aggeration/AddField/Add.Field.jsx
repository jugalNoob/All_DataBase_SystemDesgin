To permanently save category

Use updateMany():

db.registers.updateMany(
  { age: { $gte: 18 } },
  { $set: { category: "Adult" } }
)




db.registers.updateMany(
  {},
  [
    {
      $set: {
        category: {
          $cond: [
            { $gte: ["$age", 18] },
            "Adult",
            "Minor"
          ]
        }
      }
    }
  ]
)