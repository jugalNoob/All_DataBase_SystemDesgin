7️⃣ Using null in Aggregation
Replace null with default value
db.manapis.aggregate([
  {
    $project: {
      name: 1,
      age: {
        $ifNull: ["$age", 0]
      }
    }
  }
])

Input:

{ name: "Rohan", age: null }

Output:

{ name: "Rohan", age: 0 }



4️⃣ Find documents where age is NOT null
db.manapis.find({
  age: { $ne: null }
})

Result:

{ name: "Rahul", age: 25 }
5️⃣ Find documents where field is missing
db.manapis.find({
  age: { $exists: false }
})

Result:

{ name: "Amit" }
6️⃣ Check existence only
db.manapis.find({
  age: { $exists: true }
})

Result:

{ name: "Rahul", age: 25 }
{ name: "Rohan", age: null }

Field exists, even if value is null.