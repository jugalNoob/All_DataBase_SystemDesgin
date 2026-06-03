Here are some high-value MongoDB query and aggregation questions.

🔥 Query Traps
1. Array Equality vs $all

Data:

{
  hobbies: ["cricket", "music"]
}

Query 1:

db.users.find({
  hobbies: ["cricket", "music"]
})

Query 2:

db.users.find({
  hobbies: {
    $all: ["cricket", "music"]
  }
})
Difference?

Query 1:

Exact array match
Same order required

Query 2:

Contains both values
Order doesn't matter
Can contain extra elements
2. null vs Missing Field

Data:

{ age: null }
{ }

Query:

db.users.find({
  age: null
})
Result?

Returns BOTH documents.

Interviewers love this one.

3. $exists
db.users.find({
  age: {
    $exists: true
  }
})

Returns:

{ age: null }
{ age: 20 }

because the field exists.

4. $ne Trap
db.users.find({
  age: {
    $ne: 20
  }
})

Many think:

all ages except 20

Actually also matches:

{ }

where age is missing.

🔥 Aggregation Traps
5. $match Position

Bad:

[
  { $lookup: {...} },
  { $match: { status: "active" } }
]

Good:

[
  { $match: { status: "active" } },
  { $lookup: {...} }
]
Why?

Reduce documents before expensive stages.

6. $project Does Not Filter Documents

Many developers write:

{
  $project: {
    age: {
      $cond: [
        { $gt: ["$age", 18] },
        "$age",
        null
      ]
    }
  }
}

Thinking minors disappear.

They don't.

Use:

$match

to remove documents.

7. $group Memory Trap
{
  $group: {
    _id: "$city",
    users: {
      $push: "$$ROOT"
    }
  }
}
Problem?

Huge memory consumption.

Interview question:

Why did aggregation suddenly become slow?

Often because of large $push.

8. $unwind

Data:

{
  hobbies: ["a", "b", "c"]
}

After:

{
  $unwind: "$hobbies"
}

Result:

{ hobbies: "a" }
{ hobbies: "b" }
{ hobbies: "c" }
Interview trap

1000 documents

Each contains:

100 hobbies

After unwind:

100,000 documents

Pipeline explodes.

9. $lookup vs Embedding

Interview:

When should you NOT use $lookup?

Good answer:

High-frequency reads
Small related data
1:1 or 1:few relationships

Embed instead.

10. $facet
{
  $facet: {
    users: [...],
    analytics: [...]
  }
}

Question:

Why use $facet?

Answer:

Run multiple aggregations
in one collection scan
🔥 Senior-Level Questions
11. Explain This
[
  {
    $match: {
      age: {
        $gt: 18
      }
    }
  },
  {
    $sort: {
      age: 1
    }
  }
]

Question:

Which index?

Answer:

{
  age: 1
}

supports both match and sort.

12. $expr
db.users.find({
  $expr: {
    $gt: ["$salary", "$bonus"]
  }
})

Question:

Why use $expr?

Answer:

Compare field-to-field.

13. Aggregation Equivalent of SQL CASE
CASE
WHEN age > 18
THEN 'Adult'
ELSE 'Minor'
END

MongoDB:

{
  $cond: {
    if: { $gt: ["$age", 18] },
    then: "Adult",
    else: "Minor"
  }
}
14. Explain Pipeline Optimization

Given:

[
  { $lookup: {...} },
  { $unwind: "$orders" },
  { $group: {...} },
  { $match: {...} }
]

Question:

What's wrong?

Answer:

$match should move earlier.
15. Most Difficult Real Production Question

Pipeline:

$match
$lookup
$unwind
$group
$sort

Response time:

50ms → 8s

What do you check?

Expected answer:

Explain plan
Index usage
$lookup
$unwind
Group cardinality
Memory usage
Stage ordering
Topics I'd Add To Your Collection

You already have most aggregation operators. The biggest gaps for senior backend interviews are:

Aggregation Explain Plans
Compound Index Design
Covered Queries
Partial Indexes
Sparse Indexes
TTL Indexes
Shard Key Selection
Read Preference
Read Concern / Write Concern
Transactions
Change Streams
Query Planner
Execution Stats
Aggregation Memory Limits
Schema Migration Strategies

If you master those plus your current aggregation folder, you'll be beyond what most Node.js backend candidates know about MongoDB.