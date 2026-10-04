1. What is MongoDB?

MongoDB is a NoSQL document-based 
database that stores data in 
BSON documents instead of rows and tables.

Example:

SQL Table:

users
----------------
id | name | age
1  | Jugal| 26

MongoDB Document:

{
  "_id": "123",
  "name": "Jugal",
  "age": 26
}

MongoDB is designed for:

High scalability
Flexible schema
Large distributed systems


2. What is NoSQL?

NoSQL means Not Only SQL.

It is a database type that does not mainly 
use relational tables.

Types of NoSQL databases:

Document Database
MongoDB
Key-Value Database
Redis
Column Database
Cassandra
Graph Database
Neo4j


3. Difference between SQL and MongoDB

| SQL               | MongoDB            |
| ----------------- | ------------------ |
| Tables            | Collections        |
| Rows              | Documents          |
| Columns           | Fields             |
| Fixed schema      | Flexible schema    |
| JOIN              | $lookup / populate |
| SQL queries       | MongoDB queries    |
| MySQL, PostgreSQL | MongoDB            |


Example:

SQL:

Users Table

id | name
1  | Jugal

MongoDB:

{
"name":"Jugal"
}



4. What is a Database?

A database is a place where we store and manage data.

Example:

MongoDB
 |
 |-- ecommerce_database
       |
       |-- users
       |-- products
       |-- orders

       5. What is a Collection?

Collection is a group of MongoDB documents.

SQL equivalent:

SQL Table = MongoDB Collection

Example:

users collection

{
 name:"Jugal"
}

{
 name:"Rahul"
}
6. What is a Document?

A document is a single record in MongoDB.

Example:

{
 "_id":123,
 "name":"Jugal",
 "age":26,
 "skills":[
   "Node.js",
   "MongoDB"
 ]
}

SQL equivalent:

Row = Document


7. What is BSON?

BSON means:

Binary JSON

MongoDB stores data internally as BSON.

It supports extra data types:

Example:

JSON:

{
"age":26
}

BSON supports:

String
Number
Date
Binary
ObjectId
Decimal128



8. Difference between JSON and BSON

SON	BSON
Text format	Binary format
Human readable	Machine optimized
Less data types	More data types
Used for API communication	Used internally by MongoDB


9. What is _id field?

_id is the unique identifier of every MongoDB document.

Example:

{
 "_id":"65abc123",
 "name":"Jugal"
}

Every document must have _id.



10. Why MongoDB creates _id automatically?

Because MongoDB needs a unique identity for
 every document.

Example:

Two users:

{
"_id":1,
"name":"Jugal"
}

{
"_id":2,
"name":"Rahul"
}