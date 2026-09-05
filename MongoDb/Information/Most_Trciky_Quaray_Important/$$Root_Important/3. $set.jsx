3. $set

$set is an aggregation stage.

It adds a new field or changes an existing field.

db.users.aggregate([
  {
    $set: {
      isAdult: {
        $gte: ["$age", 18]
      }
    }
  }
])

Input:

{
  name: "Jugal",
  age: 26
}

Output:

{
  name: "Jugal",
  age: 26,
  isAdult: true
}

Think:

$set
  ↓
add/change fields




4. $addFields

$addFields does basically the same job as $set.

{
  $addFields: {
    ageNextYear: { $add: ["$age", 1] }
  }
}

Equivalent:

{
  $set: {
    ageNextYear: { $add: ["$age", 1] }
  }
}

So you can remember:

$set ≈ $addFields