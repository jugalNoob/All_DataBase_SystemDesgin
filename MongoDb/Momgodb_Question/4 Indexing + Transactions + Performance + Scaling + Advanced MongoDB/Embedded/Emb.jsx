31. Embedded Data

Embedding stores related data inside one document.

Example:

{
name:"Jugal",

address:{
city:"Jammu",
country:"India"
}
}

Advantages:

Faster reads
Single query


32. Referenced Data

Stores relation using ObjectId.

Example:

User:

{
_id:1,
name:"Jugal"
}

Post:

{
title:"MongoDB",
userId:1
}
33. When should you embed documents?

Use embedding when:

Data belongs together
Data size is small
Mostly read together

Example:

User profile:

{
name:"Jugal",

address:{
city:"Jammu"
}
}
34. When use references?

Use references when:

Data is large
Data changes separately
Many-to-many relationship

Example:

User

 |

Orders

 |

Products
35. What is N+1 Query Problem?

Problem where one query creates many extra queries.

Example:

Get users:

Query 1:
Get 100 users

Then:

Query 2:
Get posts for user 1

Query 3:
Get posts for user 2

...

Query 101

Total:

101 queries

Solution:

populate carefully
aggregation lookup
batching
36. What is Optimistic Concurrency?

Technique to prevent conflicts when multiple users update same data.

Example:

User A:

Balance = 100

User B:

Balance = 100

Both update.

MongoDB checks version before update.

37. What is versionKey (__v)?

Mongoose automatically adds:

{
"name":"Jugal",
"__v":0
}

__v tracks document version.

Used for:

Optimistic concurrency
Change tracking
38. What is timestamps:true?

Automatically creates:

{
createdAt:"date",
updatedAt:"date"
}

Example:

new Schema(
{},
{
timestamps:true
}
)
39. What is Soft Delete?

Instead of deleting data permanently, mark it deleted.

Example:

Before:

{
name:"Jugal"

After:

{
name:"Jugal",
deleted:true
}
40. How to implement Soft Delete?

Schema:

const userSchema =
new mongoose.Schema({

name:String,

isDeleted:{
type:Boolean,
default:false
}

})

Query:

User.find({
isDeleted:false
})

Benefits:

Restore data
Audit history
41. How to secure MongoDB?

Best practices:

1. Authentication

Enable username/password.

2. Authorization

Use roles:

Read
Write
Admin
3. Encrypt connection

Use TLS.

4. Validate input

Prevent:

Injection attacks
Bad data
5. Do not expose MongoDB publicly

Use firewall/network rules.

6. Backup data

Regular backups.

7. Hide credentials

Use environment variables:

MONGO_URI=mongodb://username:password

This completes the main MongoDB + Mongoose Node.js Backend Interview Questions (Beginner → Advanced).