Yes, $setWindowFields is an advanced 
MongoDB aggregation stage and is
 asked in some experienced MongoDB 
 interviews.

Think of it like SQL Window Functions
 (ROW_NUMBER(), RANK(), SUM() OVER(),
  etc.).

Why use $setWindowFields?

Normally with $group:

db.sales.aggregate([
  {
    $group: {
      _id: "$city",
      total: { $sum: "$amount" }
    }
  }
])

You lose individual documents
 because everything is grouped.

With $setWindowFields, you can:

Keep all documents
Calculate rank
Running totals
Moving averages
Row numbers
First/last value
Example Data
[
  { name: "A", score: 95 },
  { name: "B", score: 85 },
  { name: "C", score: 75 }
]
1. Row Number


db.students.aggregate([
  {
    $setWindowFields: {
      sortBy: { score: -1 },
      output: {
        rowNumber: {
          $documentNumber: {}
        }
      }
    }
  }
])

Output:

[
  { name: "A", score: 95, rowNumber: 1 },
  { name: "B", score: 85, rowNumber: 2 },
  { name: "C", score: 75, rowNumber: 3 }
]

Like SQL:

ROW_NUMBER()



2. Rank
db.students.aggregate([
  {
    $setWindowFields: {
      sortBy: { score: -1 },
      output: {
        rank: {
          $rank: {}
        }
      }
    }
  }
])

Output:

[
  { score: 95, rank: 1 },
  { score: 85, rank: 2 },
  { score: 75, rank: 3 }
]



3. Running Total

Data:

[
  { day: 1, sales: 100 },
  { day: 2, sales: 200 },
  { day: 3, sales: 300 }
]

Query:

db.sales.aggregate([
  {
    $setWindowFields: {
      sortBy: { day: 1 },
      output: {
        runningTotal: {
          $sum: "$sales",
          window: {
            documents: ["unbounded", "current"]
          }
        }
      }
    }
  }
])

Output:

[
  { day: 1, sales: 100, runningTotal: 100 },
  { day: 2, sales: 200, runningTotal: 300 },
  { day: 3, sales: 300, runningTotal: 600 }
]


4. Moving Average
db.sales.aggregate([
  {
    $setWindowFields: {
      sortBy: { day: 1 },
      output: {
        avgSales: {
          $avg: "$sales",
          window: {
            documents: [-1, 1]
          }
        }
      }
    }
  }
])

This calculates the average of:

Previous document
Current document
Next document



5. Partition (Most Important)

Data:

[
  { city: "Delhi", sales: 100 },
  { city: "Delhi", sales: 200 },
  { city: "Mumbai", sales: 300 }
]

Query:

db.sales.aggregate([
  {
    $setWindowFields: {
      partitionBy: "$city",
      output: {
        cityTotal: {
          $sum: "$sales",
          window: {
            documents: ["unbounded", "unbounded"]
          }
        }
      }
    }
  }
])

Output:

[
  { city: "Delhi", sales: 100, cityTotal: 300 },
  { city: "Delhi", sales: 200, cityTotal: 300 },
  { city: "Mumbai", sales: 300, cityTotal: 300 }
]

Like SQL:

PARTITION BY city
Interview Use Cases
Leaderboard
$rank

Gaming apps, exam results.

Running Revenue
$sum

Daily revenue dashboards.

Moving Average
$avg

Stock prices, analytics.

Row Numbers
$documentNumber

Pagination, ranking.

Fresher vs Experienced

For a fresher backend role:

Know well:

$match
$project
$group
$sort
$lookup
$facet
$unwind
$addFields

These are far more commonly asked.

$setWindowFields is an advanced topic. Knowing the idea that it provides ranking, running totals, and window calculations while keeping documents intact is usually enough unless you're interviewing for a MongoDB-heavy or senior backend position.