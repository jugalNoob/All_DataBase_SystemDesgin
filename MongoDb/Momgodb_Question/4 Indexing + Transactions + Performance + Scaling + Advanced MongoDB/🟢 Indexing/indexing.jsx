🟢 Indexing
1. What is an Index?

An index is a data structure that helps MongoDB find documents faster.

Without index:

Collection
 |
Scan every document
 |
Find matching data

This is called Collection Scan.

With index:

Query
 |
Index
 |
Direct document location

Much faster.

Example:

Users:

{
"name":"Jugal",
"email":"jugal@gmail.com"
}

Create index:

db.users.createIndex({
 email:1
})

Now searching email is faster.

2. Why do we use Indexes?

Indexes improve:

Query speed
Sorting performance
Searching performance

Example:

Without index:

User.find({
email:"test@gmail.com"
})

MongoDB checks:

User 1
User 2
User 3
...
User 1 million

With index:

email index
     |
Direct user


3. Types of Indexes

1. Single Field Index


Index on one field.

Example:

db.users.createIndex({
age:1
})


2. Compound Index

Index on multiple fields.

Example:


db.users.createIndex({
country:1,
age:1
})

Query:

User.find({
country:"India",
age:26
})


3. Unique Index

Prevents duplicate values.

Example:

db.users.createIndex(
{
email:1
},
{
unique:true
}
)

Example:

Allowed:

a@gmail.com

Not allowed:

a@gmail.com
a@gmail.com


4. Text Index

Used for text searching.

Example:

db.products.createIndex({
description:"text"
})

Search:

db.products.find({
$text:{
$search:"phone"
}
})


5. TTL Index

TTL = Time To Live

Automatically deletes documents after time.

Example:

Sessions:

{
token:"abc",
createdAt:"2026-07-28"
}

Create TTL:

db.sessions.createIndex(
{
createdAt:1
},
{
expireAfterSeconds:3600
}
)

Document deleted after 1 hour.

Used for:

OTP
Sessions
Cache data
6. Sparse Index

Indexes only documents where field exists.

Example:

Documents:

{
name:"Jugal",
phone:"123"
}

{
name:"Rahul"
}

Sparse index:

{
phone:1
}

Only indexes:

phone exists
7. Partial Index

Indexes documents matching a condition.

Example:

Only active users:

db.users.createIndex(
{
email:1
},
{
partialFilterExpression:{
status:"active"
}
}
)
8. When should you avoid indexes?

Indexes have cost.

Problems:

Extra storage
Slower writes
More memory usage

Example:

Every insert:

Insert document
       |
Update all indexes

Too many indexes slow writes.