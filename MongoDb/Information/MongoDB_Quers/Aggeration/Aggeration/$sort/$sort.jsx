$sort is one of the most common MongoDB aggregation stages.

What is $sort?

It sorts documents.

Similar to SQL:

ORDER BY age ASC
ORDER BY age DESC
Data
{ name: "John", age: 30 }
{ name: "Mike", age: 20 }
{ name: "David", age: 25 }
Sort Ascending
db.manapis.aggregate([
  {
    $sort: {
      age: 1
    }
  }
])
Output
{ name: "Mike", age: 20 }
{ name: "David", age: 25 }
{ name: "John", age: 30 }
Meaning
1 = ASCENDING
Small → Large
Sort Descending
db.manapis.aggregate([
  {
    $sort: {
      age: -1
    }
  }
])
Output
{ name: "John", age: 30 }
{ name: "David", age: 25 }
{ name: "Mike", age: 20 }
Meaning
-1 = DESCENDING
Large → Small
Top 5 Highest Age
db.manapis.aggregate([
  {
    $sort: {
      age: -1
    }
  },
  {
    $limit: 5
  }
])

Pipeline:

Documents
   ↓
Sort by age DESC
   ↓
Take first 5
Sort by Name
db.manapis.aggregate([
  {
    $sort: {
      name: 1
    }
  }
])

Output:

A
B
C
D
...

Alphabetical order.

Sort by Multiple Fields

Data:

{ name: "A", age: 20 }
{ name: "B", age: 20 }
{ name: "C", age: 30 }

Query:

db.manapis.aggregate([
  {
    $sort: {
      age: -1,
      name: 1
    }
  }
])

Meaning:

1. Sort age DESC
2. If age is same,
   sort name ASC
Most Common Interview Question
Highest Age
db.manapis.aggregate([
  {
    $sort: {
      age: -1
    }
  },
  {
    $limit: 1
  }
])
Second Highest Age
db.manapis.aggregate([
  {
    $sort: {
      age: -1
    }
  },
  {
    $skip: 1
    }
  ,
  {
    $limit: 1
  }
])
Third Highest Age
db.manapis.aggregate([
  {
    $sort: {
      age: -1
    }
  },
  {
    $skip: 2
  },
  {
    $limit: 1
  }
])
SQL Equivalent

MongoDB:

{
  $sort: {
    age: -1
  }
}

SQL:

ORDER BY age DESC

MongoDB:

{
  $sort: {
    age: 1
  }
}

SQL:

ORDER BY age ASC
Interview Tip

A very common pipeline is:

db.manapis.aggregate([
  {
    $match: {
      age: { $gte: 18 }
    }
  },
  {
    $sort: {
      age: -1
    }
  },
  {
    $limit: 5
  }
])

Meaning:

1. Find adults
2. Sort by age descending
3. Return top 5 oldest adults
Memory Trick
$sort: { age: 1 }
        ↓
      ASC

$sort: { age: -1 }
        ↓
      DESC

Think:

1  → Small to Large
-1 → Large to Small