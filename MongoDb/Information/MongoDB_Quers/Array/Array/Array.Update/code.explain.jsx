db.manapis.updateOne(
  { age:52 },
  { $push: { hobbies: 'XXNX' } }
)


db.manapis.updateOne(
    {},
    {$push:{hobbies:{$each:['']}}}
)


db.manapis.updateOne(
    {age:52},
    {$push:{hobbies:{$each:['sexy' , 'hot']}}}
)


db.users.updateOne(
  { age:52 },
  {
    $addToSet: {
      hobbies: "sexy"
    }
  }
)



::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

db.manapis.updateOne(
  { age:52 },
  { $pull: { hobbies: 'XXNX' , 'jugal' } }
)




✅ Your query 1
db.manapis.updateOne(
  { age: 52 },
  { $pop: { hobbies: 1 } }
)
💡 Meaning:

👉 Removes last element from hobbies array



✅ Your query 2
db.manapis.updateOne(
  { age: 52 },
  { $pop: { hobbies: -1 } }
)
💡 Meaning:

👉 Removes first element from hobbies array

🧠 Final rule (VERY IMPORTANT)


| Value | Action               |
| ----- | -------------------- |
| `1`   | remove LAST element  |
| `-1`  | remove FIRST element |

🧠 Mental model

$pop  → stack/queue behavior (first/last remove)
$pull → search & delete by value


// delete start to end 

