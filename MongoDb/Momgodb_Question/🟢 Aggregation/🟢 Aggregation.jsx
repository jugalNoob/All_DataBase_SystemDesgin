🟢 Aggregation
32. What is Aggregation?

Aggregation processes
 documents and returns calculated results.

Examples:

Count users
Group sales
Analytics

Example:

User.aggregate([
{
$group:{
_id:"$city",
total:{
$sum:1
}
}
}
])

33. What is Aggregation Pipeline?

A series of stages.

Example:

Documents

 |
$match

 |
$group

 |
$sort

 |
Result


34. $match

Filters documents.

Similar to:

find()

Example:

{
$match:{
age:26
}
}


35. $group

Groups data.

Example:

Count users by city:

{
$group:{
_id:"$city",
count:{
$sum:1
}
}
}

Output:

[
{
"_id":"Jammu",
"count":100
}
]


36. $project

Select or modify fields.

Example:

{
$project:{
name:1,
_id:0
}
}
37. $sort

Sort results.

Example:

{
$sort:{
age:-1
}
}
38. $limit

Limits results.

Example:

{
$limit:10
}
39. $skip

Skip documents.

Example:

{
$skip:20
}


40. $lookup

MongoDB join.

Example:

Users collection

+

Orders collection

=

Combined result
41. $unwind

Converts array elements into separate documents.

Example:

Before:

{
skills:[
"Node",
"MongoDB"
]
}

After unwind:

Node

MongoDB


42. $facet

Runs multiple pipelines together.

Example:

One query returns:

Total count

+

Pagination data

+

Statistics

Useful for dashboards.

43. $bucket

Groups data into ranges.

Example:

Age groups:

0-18
19-30
31-50
44. $count

Counts documents.

Example:

{
$count:"totalUsers"
}

Next Part:

Indexing + Transactions + Performance Optimization
 + Replication + Sharding + Advanced MongoDB Design Questions.