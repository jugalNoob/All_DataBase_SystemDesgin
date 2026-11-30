🟢 Aggregation
32. What is Aggregation?

Aggregation processes
 documents and returns calculated results.


 


What is Aggregation in MongoDB?

Aggregation in MongoDB means processing documents
 to get 
useful results from your data.


For example, suppose you have 1,000 users in MongoDB. You want to:


- Find users whose age is greater than 18.

- Count how many users belong to each country.

- Calculate the average age of users.

- Group users by age or country.

- Sort users by age.






33. What is Aggregation Pipeline?


A pipeline is a sequence of stages. Each stage processes 
the documents and passes its output to the next stage.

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




MongoDB: find() vs aggregate()

Feature	find()	aggregate()

Tap the button to copy the complete table, then paste it wherever you want.

## MongoDB: `find()` vs `aggregate()`

Markdown table · Ready to copy

&#x20;Copy table

| Feature                   | `find()`                    | `aggregate()`                        |
| ------------------------- | --------------------------- | ------------------------------------ |
| Main purpose              | Find and retrieve documents | Process and transform documents      |
| Syntax                    | `db.users.find()`           | `db.users.aggregate([])`             |
| Filtering                 | Query conditions            | `$match`                             |
| Sorting                   | `.sort()`                   | `$sort`                              |
| Limit documents           | `.limit()`                  | `$limit`                             |
| Select fields             | Projection argument         | `$project`                           |
| Group data                | Not directly                | `$group`                             |
| Calculate average         | Not directly                | `$avg`                               |
| Calculate sum             | Not directly                | `$sum`                               |
| Join collections          | Not directly                | `$lookup`                            |
| Unwind arrays             | Not directly                | `$unwind`                            |
| Count documents           | `.countDocuments()`         | `$count`                             |
| Multiple processing steps | Limited query operations    | Multiple pipeline stages             |
| Best for                  | Simple queries              | Complex data processing and analysis |