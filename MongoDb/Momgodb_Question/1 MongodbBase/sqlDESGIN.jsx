Yes, exactly. Here's the correct terminology:

Students Table

+----+-------+-----+--------+
| id | name  | age | city   |   ← Columns
+----+-------+-----+--------+
| 1  | Jugal | 22  | Jammu  |   ← Row
| 2  | Amit  | 23  | Delhi  |   ← Row
+----+-------+-----+--------+
Meaning
Database → Contains many tables.
Table → Students
Columns → id, name, age, city
Row → One complete record.

Example:

| 1 | Jugal | 22 | Jammu |

This entire line is one row.

Inside this row:

id = 1
name = Jugal
age = 22
city = Jammu

So:

✅ name is a column
✅ age is a column
✅ city is a column
✅ id is also a column
✅ | 1 | Jugal | 22 | Jammu | is a row
MongoDB equivalent
SQL	MongoDB
Table	Collection
Row	Document
Column	Field

SQL Row:

| 1 | Jugal | 22 | Jammu |

MongoDB Document:

{
  "_id": 1,
  "name": "Jugal",
  "age": 22,
  "city": "Jammu"
}

Here:

name, age, city are fields (same idea as columns).
The whole JSON object is one document (same idea as a row).