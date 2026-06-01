Exactly.

When you use:

{
  $bucketAuto: {
    groupBy: "$age",
    buckets: 3
  }
}

and you have 100 documents, MongoDB roughly does:

100 documents ÷ 3 buckets
≈ 33.33 documents per bucket

So it tries to create buckets like:

Bucket 1 → ~33 docs
Bucket 2 → ~33 docs
Bucket 3 → ~34 docs

The important point is:

$bucketAuto balances the number of documents, not the numeric ranges.

Example

Suppose ages are:

1,2,3,4,5,6,7,8,9,10,
...
up to 100

100 documents.

Query:

db.users.aggregate([
{
  $bucketAuto: {
    groupBy: "$age",
    buckets: 3
  }
}
])

MongoDB may create:

[
 {
   _id: { min: 1, max: 33 },
   count: 33
 },
 {
   _id: { min: 34, max: 66 },
   count: 33
 },
 {
   _id: { min: 67, max: 100 },
   count: 34
 }
]

Because the data is evenly distributed.

Uneven Data Example

Suppose:

80 users age = 25
10 users age = 50
10 users age = 80

100 documents total.

MongoDB still tries to balance document counts.

Possible result:

[
 {
   _id: { min: 25, max: 25 },
   count: 80
 },
 {
   _id: { min: 50, max: 50 },
   count: 10
 },
 {
   _id: { min: 80, max: 80 },
   count: 10
 }
]

Because MongoDB cannot split identical values across buckets arbitrarily.

Easy Memory Trick

$bucket

You decide ranges.
MongoDB counts docs.

Example:

0-20
20-40
40-60

$bucketAuto

MongoDB decides ranges.
MongoDB tries to balance docs.

Example with 100 docs:

Bucket 1 ≈ 33 docs
Bucket 2 ≈ 33 docs
Bucket 3 ≈ 34 docs

This is why $bucketAuto is often used for analytics dashboards, customer segmentation, salary distribution, and age-group analysis when you don't know the best boundaries in advance.