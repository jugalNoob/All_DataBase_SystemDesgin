Interview Answer

What is $unwind?

$unwind deconstructs an array field and creates a separate document for each array element.

Why use it?

Because aggregation operators like $group, $sort, $match often need individual array elements instead of the whole array.

Real examples:

Order products analytics
User hobbies/interests analytics
Tags counting in blogs
Categories counting
Event attendees processing

Think of $unwind as:

["A", "B", "C"]

becoming

"A"
"B"
"C"

so MongoDB can process each item individually.