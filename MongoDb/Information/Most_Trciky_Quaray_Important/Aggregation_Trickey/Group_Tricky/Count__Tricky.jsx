Which one do you want?
✅ Sum of ages (20 + 25 + 30 = 75)?
✅ Number of people (4 documents)?
✅ Count of each age (e.g. age 20 appears 2 times, age 25 appears 1 time)?


1. Sum of all ages
db.manapis.aggregate([
  {
    $group: {
      _id: null,
      totalAge: {
        $sum: "$age"
      }
    }
  }
])

Output:

[
  {
    _id: null,
    totalAge: 95
  }
]

(20 + 25 + 30 + 20 = 95)

2. Count of documents (people)
db.manapis.aggregate([
  {
    $group: {
      _id: null,
      totalUsers: {
        $sum: 1
      }
    }
  }
])

Output:

[
  {
    _id: null,
    totalUsers: 4
  }
]
3. Count how many documents have an age value

If you mean "count the age field" (i.e. count documents where age exists), use:

db.manapis.aggregate([
  {
    $group: {
      _id: null,
      ageCount: {
        $count: {}
      }
    }
  }
])

Or equivalently:

db.manapis.aggregate([
  {
    $match: {
      age: { $exists: true }
    }
  },
  {
    $count: "ageCount"
  }
])