$bucket in MongoDB: It groups documents into
 different ranges based on a specified
  field, such as age ranges (0–18, 19–30, and 31–60).


MongoDB $bucket has 5 main fields:
Field	   Simple meaning
groupBy    Field used to group documents into ranges
boundaries  Defines the range limits
default	    Name for values that don't fit any range
output	    Specifies what results to calculate for each range
_id         Automatically contains the range's lower boundary in the output



How the boundaries work
- 0–17 → first bucket
- 18–29 → second bucket
- 30–59 → third bucket
- Values below 0 or 60 and above → "Other" bucket, 
if present.

Remember: boundaries uses inclusive lower 
limits and exclusive upper limits. For example,
 18 belongs to the 18–29 bucket, not the 0–17 bucket.


 2 . :::::::::::::::::::::::::::::::::: ------------------- ::::::::::::::::::


 ou are almost correct! MongoDB $bucket divides documents into groups based on the boundaries you provide.

Your query:
db.manapis.aggregate([
  {
    $bucket: {
      groupBy: "$age",
      boundaries: [10, 18, 30],
      default: "30",
      output: {
        sum: { $sum: 1 },
        max: { $max: "$age" }
      }
    }
  }
])


1. How do the boundaries work?
Important: $bucket uses inclusive lower boundaries and exclusive upper boundaries.

With boundaries: [10, 18, 30], MongoDB creates these ranges:
Bucket 1
10 ≤ age < 18

Ages 10, 11, 12, 13, 14, 15, 16, 17


Bucket 2
18 ≤ age < 30

Ages 18 through 29


Default bucket
Other values

Ages below 10 or ages 30 and above, if those values exist.


Notice that $bucket does not automatically create a bucket for ages below 10. Those documents go into the default bucket.
2. Example with data
Suppose your collection contains:
[
  { name: "A", age: 5 },
  { name: "B", age: 10 },
  { name: "C", age: 15 },
  { name: "D", age: 18 },
  { name: "E", age: 25 },
  { name: "F", age: 30 },
  { name: "G", age: 40 }
]


Your aggregation returns results similar to these:
[
  {
    _id: 10,
    sum: 2,
    max: 15
  },
  {
    _id: 18,
    sum: 2,
    max: 25
  },
  {
    _id: "30",
    sum: 3,
    max: 40
  }
]


Explanation:
- _id: 10: ages 10 and 15. Count = 2, maximum = 15.
- _id: 18: ages 18 and 25. Count = 2, maximum = 25.
- _id: "30": ages 5, 30 and 40. Count = 3, maximum = 40.
Here, sum: { $sum: 1 } counts documents in each bucket, and max: { $max: "$age" } finds the maximum age in that bucket.

One detail: Your default: "30" is a string, whereas the numeric boundaries are numbers. MongoDB permits a default bucket ID, but using default: "Other" makes the intention clearer.