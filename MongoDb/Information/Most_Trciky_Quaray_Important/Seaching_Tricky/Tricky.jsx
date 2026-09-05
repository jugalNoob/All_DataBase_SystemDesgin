//Check any Vaulde 
db.manapis.find({name:{ $in:['$Grant', 'sigird' , 'jugal']}})




2. Check With condination 
db.manapis.find({ $expr:{ $eq:[{$strLenCP:'$name'} ,4] } })





7. Find names with length greater than 5


db.users.find({
  name: /^.{6,}$/
})



8. Search inside an array

Document:

{
  name: "Jugal",
  skills: ["Node", "MongoDB", "Redis"]
}

Query:

db.users.find({
  skills: "Redis"
})



9. Array contains ALL values


db.users.find({
  skills: {
    $all: ["Node", "MongoDB"]
  }
})




11. Search nested object
{
  name: "Jugal",
  address: {
    city: "Jammu"
  }
}


db.users.find({
  "address.city": "Jammu"
})



12. Field exists


db.users.find({
  email: {
    $exists: true
  }
})


13. Field does not exist
db.users.find({
  email: {
    $exists: false
  }
})


14. Multiple conditions

db.users.find({
  age: { $gt: 18 },
  salary: { $gt: 50000 }
})

AND is implicit.

15. OR Query



db.users.find({
  $or: [
    { city: "Jammu" },
    { city: "Delhi" }
  ]
})


16. NOT Equa

db.users.find({
  age: {
    $ne: 18
  }
})


17. IN Operator
db.users.find({
  city: {
    $in: ["Jammu", "Delhi", "Mumbai"]
  }
})

SQL:

WHERE city IN (...)


18. NOT IN
db.users.find({
  city: {
    $nin: ["Jammu", "Delhi"]
  }
})


19. Search by multiple regex conditions

Starts with J and ends with l:

db.users.find({
  name: /^J.*l$/i
})

Matches:

Jugal
Jal


20. Search duplicate values (Aggregation)


db.users.aggregate([
  {
    $group: {
      _id: "$email",
      count: { $sum: 1 }
    }
  },
  {
    $match: {
      count: { $gt: 1 }
    }
  }
])


21. Find documents where array length > 2
db.users.find({
  $expr: {
    $gt: [
      { $size: "$skills" },
      2
    ]
  }
})


22. Search by current year


db.users.find({
  createdAt: {
    $gte: new Date("2026-01-01"),
    $lt: new Date("2027-01-01")
  }
})


23. Find second highest salary


db.users.find()
.sort({ salary: -1 })
.skip(1)
.limit(1)


24. Find users with even age

db.users.find({
  $expr: {
    $eq: [
      { $mod: ["$age", 2] },
      0
    ]
  }
})


25. Case-insensitive exact name search
db.users.find({
  name: /^jugal$/i
})

Matches:

Jugal
JUGAL
jugal
JuGaL