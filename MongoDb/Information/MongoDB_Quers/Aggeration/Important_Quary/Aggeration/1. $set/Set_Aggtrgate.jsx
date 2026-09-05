1. $set

$set adds a new field or updates an existing field.

It is an alias of $addFields.

Example Collection


{
    name: "Jugal",
    age: 22
}
Query
db.users.aggregate([
  {
    $set: {
      status: "Active"
    }
  }
])
Output
{
    name: "Jugal",
    age: 22,
    status: "Active"
}
Update Existing Field
db.users.aggregate([
  {
    $set: {
      age: 25
    }
  }
])

Output

{
    name: "Jugal",
    age: 25
}
Calculate New Value
db.users.aggregate([
  {
    $set: {
      nextAge: {
        $add: ["$age", 1]
      }
    }
  }
])

Output

{
    age:22,
    nextAge:23
}