In MongoDB, after using find() you can chain sort(), limit(), skip(), and other cursor commands. These are very common backend interview questions.

1️⃣ Basic Query
db.main.find()


Meaning:

Return all documents from the collection "main"


Example data

{ name: "Aman", age: 22 }
{ name: "Jugal", age: 25 }
{ name: "Rahul", age: 20 }


Output

All documents returned

2️⃣ Sort Command
db.main.find().sort({ age: 1 })


Meaning

Sort by age ascending


Result

Rahul 20
Aman 22
Jugal 25

Descending Sort
db.main.find().sort({ age: -1 })


Meaning

highest age first


Result

Jugal 25
Aman 22
Rahul 20

3️⃣ Limit Command
db.main.find().limit(2)


Meaning

return only 2 documents


Result

Aman
Jugal

4️⃣ Sort + Limit (Very Common)
db.main.find()
.sort({ age: -1 })
.limit(1)


Meaning

Find highest age


Result

Jugal 25


Interviewers ask this often.

5️⃣ Skip Command
db.main.find()
.skip(1)


Meaning

skip first document

6️⃣ Pagination (Real Backend API)
db.main.find()
.skip(10)
.limit(10)


Meaning

page 2 data


Example

page 1 → skip 0 limit 10
page 2 → skip 10 limit 10
page 3 → skip 20 limit 10


Used in Node.js APIs.

7️⃣ Sort + Skip + Limit (Interview Trick)
db.main.find()
.sort({ age:-1 })
.skip(1)
.limit(1)


Meaning

Find second highest age

8️⃣ Count Documents
db.main.find().count()


or

db.main.countDocuments()


Meaning

Total documents in collection

9️⃣ Projection After Find
db.main.find(
 {},
 { name:1, age:1, _id:0 }
)


Meaning

show only name and age
hide _id

🔟 Real Backend Query Example
db.main.find({ age: { $gt:20 } })
.sort({ age:-1 })
.limit(5)


Meaning

users age > 20
top 5 highest age

🎯 MongoDB Cursor Chain Order

Typical order:

find → sort → skip → limit


Example

db.main.find()
.sort({age:-1})
.skip(10)
.limit(10)
