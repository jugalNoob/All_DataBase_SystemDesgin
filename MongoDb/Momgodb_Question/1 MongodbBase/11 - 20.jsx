11. What is ObjectId?

ObjectId is MongoDB's default

 unique identifier.

Example:

65a8f3e92b4c9d1234567890

It contains:

Timestamp

Machine ID

Process ID

Counter

Advantages:

Unique

Generated automatically

Sortable by creation time

12. MongoDB vs MySQL


MongoDB
{
name:"Jugal",
skills:[
"Node",
"React"
]
}
MySQL
Users

id | name

Skills Table

user_id | skill

MongoDB is better for:

Rapid development


Flexible data

MySQL is better for:

Complex relationships

Financial systems


13. Advantages of MongoDB

1. Flexible Schema

You can store different structures.

Example:

User 1:

{
"name":"Jugal"
}

User 2:

{
"name":"Rahul",
"age":25
}


2. High Scalability

Supports:

Replication

Sharding


3. Fast Development

JSON-like structure matches
 JavaScript objects.

14. Disadvantages of MongoDB


More storage usage

Complex joins are harder

Poor schema design can create problems

Transactions are newer compared


 to SQL databases


15. MongoDB Data Model

MongoDB model:

Database

 |
 Collections

 |
 Documents

 |
 Fields

Example:

shop

 |
 users

 |
 {
 name:"Jugal",
 age:26
 }


🟢 Mongoose Basics


16. What is Mongoose?

Mongoose is an ODM 
(Object Data Modeling) 
library for MongoDB in Node.js.

It provides:

Schema

Validation

Middleware

Query helpers

Relationships

Example:

Without Mongoose:

db.users.insert({

name:"Jugal"

})

With Mongoose:

User.create({

name:"Jugal"

})


17. Why use Mongoose?

MongoDB itself is schema-less.

Mongoose adds structure:

Example:

const userSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

age:{
type:Number
}

})

Benefits:

Validation

Cleaner code

Middleware

Easier queries


18. MongoDB Driver vs Mongoose

MongoDB Driver

Official MongoDB package.

Example:

db.collection("users")

.find()

Advantages:

More control

Faster

Mongoose


Higher-level abstraction.

Example:

User.find()

Advantages:

Schema
Validation
Middleware


19. What is Schema?

Schema defines document structure.

Example:

const userSchema =

new mongoose.Schema({

name:String,

email:String,

age:Number

})

It defines:

Fields

Types

Rules


20. What is Model?

Model is a constructor
 created from schema.

Example:

const User =
mongoose.model(
"User",
userSchema
)

Model communicates with
 MongoDB collection.

