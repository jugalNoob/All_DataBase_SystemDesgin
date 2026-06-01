

1. $ (First Match Only)
db.students.updateOne(
  { "subjects.name": "Science" },
  {
    $set: {
      "subjects.$.marks": 90
    }
  }
)

Updates only the first matching array element.

2. $[] (All Elements)
db.students.updateOne(
  {},
  {
    $inc: {
      "subjects.$[].marks": 5
    }
  }
)

Updates every element in the array.

3. $[identifier] + arrayFilters


db.students.updateOne(
  {},
  {
    $set: {
      "subjects.$[sub].marks": 90
    }
  },
  {
    arrayFilters: [
      { "sub.name": "Science" }
    ]
  }
)
