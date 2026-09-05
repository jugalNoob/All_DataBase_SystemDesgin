🟢 Performance Optimization
15. What is lean()?

lean() returns plain JavaScript objects instead of Mongoose documents.

Normal:

const users =
await User.find();

Returns:

Mongoose Document

With lean:

const users =
await User.find().lean();

Returns:

Plain Object
16. Why is lean() faster?

Mongoose documents contain extra features:

Save()
Validation
Middleware
Change tracking

Example:

Normal:

MongoDB
 |
Mongoose Document
 |
Application

Lean:

MongoDB
 |
Plain Object
 |
Application

Less memory usage.

17. lean() vs Normal Query
Normal Query	lean()
Mongoose document	Plain object
More memory	Less memory
Can use save()	Cannot use save()
Slower	Faster
18. What is Projection?

Projection selects required fields only.

Example:

Instead of:

{
name:"Jugal",
age:26,
password:"123",
address:"Jammu"
}

Return:

{
name:"Jugal"
}

Query:

User.find()
.select("name")

Benefits:

Less network data
Faster response
19. What is Cursor?

Cursor is a pointer to query results.

Example:

const cursor =
User.find().cursor();

MongoDB does not load everything into memory.

20. What is Streaming?

Streaming processes data gradually instead of loading all data.

Example:

Bad:

Download 10 million users
     |
Memory full

Good:

User 1
process

User 2
process

User 3
process

Used for:

Reports
Data export
Big files
21. How to optimize MongoDB queries?

Best practices:

1. Create proper indexes
email:1
2. Use projection
.select("name")
3. Use lean()
.find().lean()
4. Avoid large skip()

Use cursor pagination.

5. Analyze queries

Use:

.explain()

Example:

User.find({
email:"a@gmail.com"
})
.explain()