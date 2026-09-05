Quick Interview Summary
SQL	MongoDB

Data stored in Tables	Data stored in Collections

One record = Row	One record = Document

One property = Column	One property = Field

Fixed schema	Flexible schema
Uses SQL queries	Uses JSON/BSON-style documents

One-line memory trick:

SQL: Database → Table → Row → Column
MongoDB: Database → Collection → Document → Field



What is NoSQL?

NoSQL means Not Only SQL.

Instead of tables, it stores data as documents.

MongoDB is a NoSQL database.



::: MongoDB Structure :: 


Database
   ↓
Collection
   ↓
Document

:: :: Example:

School Database
     ↓
Students Collection
     ↓
{
   name: "Jugal",
   age: 22,
   city: "Jammu"
}

:: ::

SQL vs MongoDB

| SQL      | MongoDB    |
| -------- | ---------- |
| Database | Database   |
| Table    | Collection |
| Row      | Document   |
| Column   | Field      |


SQL Example
Students Table

//users NAME Tablem 
+----+-------+-----+--------+
| id | name  | age | city   |
+----+-------+-----+--------+
| 1  | Jugal | 22  | Jammu |
| 2  | Amit  | 23  | Delhi |
+----+-------+-----+--------+

| 1  | Jugal | 22  | Jammu | /// this row  

name age is a  cloumn


MongoDB Example
Students Collection

Document 1

{
  "_id": 1,
  "name": "Jugal",
  "age": 22,
  "city": "Jammu"
}

Document 2

{
  "_id": 2,
  "name": "Amit",
  "age": 23,
  "city": "Delhi"
}

Each { } is a document.

:: :: 

What is a Collection?

A collection is like a table.

Example:

School Database

├── Students Collection
├── Teachers Collection
└── Courses Collection

:: :: 

What is a Document?

A document is one record.

Example:

{
  "_id": 1,
  "name": "Jugal",
  "age": 22,
  "city": "Jammu"
}

This entire object is one document.


:: ::

What is a Field?

A field is one piece of information inside a document.

Example:

{
  "name": "Jugal",
  "age": 22
}

Fields are:

name
age


:: :: 
What is a Schema?

A schema defines the structure of data.

SQL Schema (fixed)

Every row must have the same columns.

Students

id
name
age
city

Every row looks like:

1  Jugal 22 Jammu
2  Amit  23 Delhi




MongoDB (without schema)

Documents can have different fields.

Document 1

{
  "name": "Jugal",
  "age": 22
}

Document 2

{
  "name": "Amit",
  "city": "Delhi",
  "phone": "9999999999"
}

MongoDB allows this flexibility.

:: :: 

Mongoose Schema (used with Node.js)

Although MongoDB itself is schema-flexible, Mongoose lets you define a schema.

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  city: String
});

This helps validate that documents have the expected fields.


Easy Real-Life Example

Imagine a school.

SQL
School
   ↓
Students Table
   ↓
+----+-------+-----+
| id | name  | age |
+----+-------+-----+
| 1  | Jugal | 22  |
| 2  | Amit  | 23  |
+----+-------+-----+


MongoDB
School Database
      ↓
Students Collection
      ↓

{
   name: "Jugal",
   age: 22
}

{
   name: "Amit",
   age: 23,
   hobby: "Cricket"
}
Quick Interview Summary
SQL	MongoDB
Data stored in Tables	Data stored in Collections
One record = Row	One record = Document
One property = Column	One property = Field
Fixed schema	Flexible schema
Uses SQL queries	Uses JSON/BSON-style documents

One-line memory trick:

SQL: Database → Table → Row → Column
MongoDB: Database → Collection → Document → Field