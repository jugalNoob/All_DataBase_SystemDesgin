db.manapis.aggregate([
  {
    $match: {
      age: { $gt: 18 }
    }
  }, {$sort:{age:1}},
  {
    $group: {
      _id: {
        name: "$name",
        age: "$age"
      }
    }
  }
])


[
  { name: "John", age: 20 },
  { name: "John", age: 20 },
  { name: "John", age: 25 },
  { name: "Alice", age: 20 }
]

[
  {
    _id: {
      name: "John",
      age: 20
    }
  },
  {
    _id: {
      name: "John",
      age: 25
    }
  },
  {
    _id: {
      name: "Alice",
      age: 20
    }
  }
]