Meaning of Each Field


1️⃣ groupBy


groupBy: "$age"
Meaning

Which field should MongoDB use for grouping.

Here:

age

is used.

MongoDB checks each document's age.

2️⃣ boundaries

boundaries: [0, 30, 40]

Meaning

Defines bucket ranges.

MongoDB creates buckets like:

| Bucket | Range         |
| ------ | ------------- |
| 0      | 0 ≤ age < 30  |
| 30     | 30 ≤ age < 40 |



Anything outside goes to default.

Important Rule

Bucket ranges are:

lower inclusive
upper exclusive

Meaning:

0 <= age < 30
30 <= age < 40


3️⃣ default


default: "40+"

If value doesn't fit any boundary.

Example:

age: 50

goes into:

"40+"

bucket.

4️⃣ output

Custom calculations inside each bucket.

count
count: { $sum: 1 }

Counts documents.

minAge
minAge: { $min: "$age" }

Smallest age in bucket.

maxAge
maxAge: { $max: "$age" }

Largest age in bucket.

avgAge
avgAge: { $avg: "$age" }

Average age.

Output

MongoDB returns:

[
  {
    _id: 0,
    count: 2,
    minAge: 20,
    maxAge: 25,
    avgAge: 22.5
  },
  {
    _id: 30,
    count: 1,
    minAge: 35,
    maxAge: 35,
    avgAge: 35
  },
  {
    _id: "40+",
    count: 1,
    minAge: 50,
    maxAge: 50,
    avgAge: 50
  }
]



Advanced Version

MongoDB also has:

$bucketAuto

Automatically creates buckets.

{
  $bucketAuto:{
    groupBy:"$age",
    buckets:5
  }
}

MongoDB auto-generates ranges.

Interview-Level Understanding

If interviewer asks:

Why use $bucket?

Answer:

$bucket is used for range-based aggregation and analytics. It groups documents into defined ranges and performs calculations like count, average, min, and max inside each range. Commonly used in dashboards, analytics, reporting, and business intelligence systems.