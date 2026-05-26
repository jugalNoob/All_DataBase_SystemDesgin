MongoDB Query & Aggregation Important Interview Questions
1️⃣ Basic Queries

How do you find documents where a field is greater than a certain value?

Example: age > 25

Concept: $gt, $gte, $lt, $lte

How do you filter documents by multiple conditions?

Example: gender = "male" and isEligible = true

Operators: $and, $or, $in, $nin

How do you project only certain fields from a collection?

Example: show only name and email

Operator: $project

2️⃣ Aggregation Basics

Explain $group in MongoDB.

Example: Count users per age, or calculate average score per group.

Operators: $sum, $avg, $min, $max, $push, $addToSet

How do you group documents and store them in arrays?

Example: $push: "$$ROOT" vs $addToSet: "$name"

How do you filter after grouping?

Operator: $match after $group (pipeline stage filtering)

3️⃣ Bucketing / Ranges

How do you bucket numeric values into ranges?

Example: age 0–30, 30–40, 40–50

Operator: $bucket, $bucketAuto

How do you handle values outside bucket ranges?

Option: default field in $bucket

4️⃣ Joins / $lookup

How do you join two collections in MongoDB?

Operator: $lookup

Example: users → orders

How do you filter joined data?

$lookup with pipeline and $expr

Example: only include orders price > 100

How do you only project specific fields from the joined collection?

$project inside $lookup.pipeline

How do you perform a left outer join and handle users with no matching orders?

$lookup automatically does left join, unmatched users get an empty array.

5️⃣ Advanced / Real-World

How do you calculate total / average per group using $group?

Example: total price per country or avg age per gender

How do you sort and limit results in aggregation?

Operators: $sort, $limit

How do you combine multiple stages in a real-world query?

Example:

$match → $lookup → $project → $group → $sort → $limit


Used for dashboards, analytics, and reporting.

How do you filter nested arrays inside documents?

Operators: $filter, $elemMatch

6️⃣ Bonus / Optimization

How can you optimize $lookup for large collections?

Index on foreignField (e.g., userId)

$match early in pipeline to reduce documents

What is the difference between $push and $addToSet?

$push: duplicates allowed

$addToSet: only unique values

When do you use $bucket vs $bucketAuto?

$bucket: manual ranges

$bucketAuto: automatic ranges based on data distribution