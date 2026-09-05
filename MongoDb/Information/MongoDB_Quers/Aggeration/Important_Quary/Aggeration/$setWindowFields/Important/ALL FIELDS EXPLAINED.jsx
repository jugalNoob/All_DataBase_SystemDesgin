ALL FIELDS EXPLAINED
1. partitionBy

Like SQL:

PARTITION BY

Used to divide documents into groups.

Example:

partitionBy: "$country"

Meaning:

calculate separately for each country
Example

Data:

[
  { country: "India", sales: 100 },
  { country: "India", sales: 200 },
  { country: "USA", sales: 500 }
]

Partitioning:

India group
USA group

Running totals happen separately.

2. sortBy

Defines order of calculations.

Example:

sortBy: { createdAt: 1 }

Ascending order.

Important because window calculations need ordering.

Without sorting:

running totals become meaningless
3. output

Defines calculated fields.

Example:

output: {
  runningTotal: {}
}

MongoDB adds new fields to documents.

4. Window Operators

Inside output.

Example:

$sum
$avg
$min
$max
$count
$rank
$denseRank
$shift
Common Operators


| Operator     | Meaning             |
| ------------ | ------------------- |
| `$sum`       | running sum         |
| `$avg`       | moving average      |
| `$min`       | minimum value       |
| `$max`       | maximum value       |
| `$count`     | count rows          |
| `$rank`      | ranking             |
| `$denseRank` | dense ranking       |
| `$shift`     | previous/next value |




5. window

Defines WHICH nearby documents are included.

Example:

window: {
  documents: ["unbounded", "current"]
}

Meaning:

from first document → current document
Window Types
A. Documents Window

Based on document positions.

Example:

window: {
  documents: [-1, 1]
}

Meaning:

previous document
current document
next document
B. Range Window

Based on values.

Example:

window: {
  range: [-10, 10],
  unit: "day"
}

Meaning:

10 days before → 10 days after

Used in time-series analytics.

Special Keywords

| Keyword       | Meaning                      |
| ------------- | ---------------------------- |
| `"current"`   | current document             |
| `"unbounded"` | first/last possible document |






