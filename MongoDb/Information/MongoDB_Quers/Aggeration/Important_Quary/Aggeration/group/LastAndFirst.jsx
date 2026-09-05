xample Data
[
  { name: "Jugal", department: "IT", salary: 5000 },
  { name: "Rahul", department: "IT", salary: 6000 },
  { name: "Amit", department: "IT", salary: 7000 },
  { name: "Karan", department: "HR", salary: 4000 },
  { name: "Rohit", department: "HR", salary: 4500 }
]
$first
db.manapis.aggregate([
  { $sort: { salary: 1 } },
  {
    $group: {
      _id: "$department",
      firstSalary: { $first: "$salary" }
    }
  }
])
Output
[
  { _id: "HR", firstSalary: 4000 },
  { _id: "IT", firstSalary: 5000 }
]

After sorting by salary ascending:

HR: 4000, 4500
IT: 5000, 6000, 7000

$first picks the first value in each group.

$last
db.manapis.aggregate([
  { $sort: { salary: 1 } },
  {
    $group: {
      _id: "$department",
      lastSalary: { $last: "$salary" }
    }
  }
])
Output
[
  { _id: "HR", lastSalary: 4500 },
  { _id: "IT", lastSalary: 7000 }
]

$last picks the last value in each group.

Real Interview Example
Lowest and Highest Salary per Department
db.manapis.aggregate([
  { $sort: { salary: 1 } },
  {
    $group: {
      _id: "$department",
      lowestSalary: { $first: "$salary" },
      highestSalary: { $last: "$salary" }
    }
  }
])

Output:

[
  {
    _id: "IT",
    lowestSalary: 5000,
    highestSalary: 7000
  },
  {
    _id: "HR",
    lowestSalary: 4000,
    highestSalary: 4500
  }
]
Get Employee Names Instead of Salary
db.manapis.aggregate([
  { $sort: { salary: 1 } },
  {
    $group: {
      _id: "$department",
      lowestPaidEmployee: { $first: "$name" },
      highestPaidEmployee: { $last: "$name" }
    }
  }
])

Result:

[
  {
    _id: "IT",
    lowestPaidEmployee: "Jugal",
    highestPaidEmployee: "Amit"
  },
  {
    _id: "HR",
    lowestPaidEmployee: "Karan",
    highestPaidEmployee: "Rohit"
  }
]
Easy Memory Trick
$sort -> $group

$first = first document/value in the group
$last  = last document/value in the group

Without $sort, $first and $last use the natural order of incoming documents, which may not be what you expect. That's why interviewers often expect: