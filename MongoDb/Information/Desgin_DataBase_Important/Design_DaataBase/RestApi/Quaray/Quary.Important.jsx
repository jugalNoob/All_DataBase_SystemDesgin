//Rest Api searching Quaray 


db.manapis.find({name:/^ju/i})

db.manapis.find({
  $or: [
    { name: /ju/i },
    { email: /ju/i },
    { country: /ju/i }
  ]
})



//Check Age 

db.manapis.find({age:{$gte:18}})
db.manapis.find({age:{$lte:18}})
db.manapis.find({age:{$ne:18}})
db.manapis.find({age:{$gte:18}})

db.manapis.find({age:{$in:[10 , 20 , 30]}})

//Hoobbies Quaray --------------------->>

db.manapis.find({age:{$in:[10 , 20 , 30]}})


db.manapis.find({age:{$nin:[10 , 20 , 30]}})



Yes. Your queries are good for basics, but for interviews and real REST APIs, you should add more operators.

Using your schema:

const userSchema = new mongoose.Schema({
  name: String,
  price: Number,
  age: Number,
  birthDate: Date,
  bloodGroup: String,
  email: String,
  hobbies: [String],
  country: String,
  bio: String,
  isEligible: Boolean,
  gender: String,
  date: Date
});
1. Search by Name
db.manapis.find({ name: /^ju/i })

Result:

Jugal
Junaid
Justin
2. Age Queries
db.manapis.find({ age: { $gte: 18 } }) // >=18

db.manapis.find({ age: { $lte: 18 } }) // <=18

db.manapis.find({ age: { $ne: 18 } }) // not 18

db.manapis.find({ age: { $gt: 18 } }) // >18

db.manapis.find({ age: { $lt: 18 } }) // <18
3. IN and NOT IN
db.manapis.find({
  age: { $in: [10, 20, 30] }
})

Age is 10 OR 20 OR 30

db.manapis.find({
  age: { $nin: [10, 20, 30] }
})

Age is NOT 10,20,30

4. Country Search
db.manapis.find({
  country: "India"
})
db.manapis.find({
  country: { $in: ["India", "USA"] }
})
5. Gender Query
db.manapis.find({
  gender: "Male"
})
db.manapis.find({
  gender: { $in: ["Male", "Female"] }
})
6. Boolean Query
db.manapis.find({
  isEligible: true
})
db.manapis.find({
  isEligible: false
})
7. Hobbies Query

Contains cricket:

db.manapis.find({
  hobbies: "Cricket"
})

Contains cricket OR music:

db.manapis.find({
  hobbies: {
    $in: ["Cricket", "Music"]
  }
})

Contains BOTH cricket and music:

db.manapis.find({
  hobbies: {
    $all: ["Cricket", "Music"]
  }
})
8. Blood Group
db.manapis.find({
  bloodGroup: "O+"
})
db.manapis.find({
  bloodGroup: {
    $in: ["A+", "B+"]
  }
})
9. Email Search
db.manapis.find({
  email: /gmail/i
})

Find all Gmail users.

10. Price Range
db.manapis.find({
  price: {
    $gte: 100,
    $lte: 1000
  }
})

100 to 1000

11. AND Query
db.manapis.find({
  age: { $gte: 18 },
  country: "India"
})

Age >=18 AND country India

12. OR Query
db.manapis.find({
  $or: [
    { country: "India" },
    { country: "USA" }
  ]
})
13. NOT Query
db.manapis.find({
  country: {
    $not: /^India$/i
  }
})

Not India

14. Sort

Youngest first:

db.manapis.find().sort({
  age: 1
})

Oldest first:

db.manapis.find().sort({
  age: -1
})
15. Pagination

First 5 users:

db.manapis.find()
.skip(0)
.limit(5)

Second page:

db.manapis.find()
.skip(5)
.limit(5)

REST API style:

const page = 2;
const limit = 5;

db.manapis.find()
.skip((page - 1) * limit)
.limit(limit);
16. Projection

Only name and age:

db.manapis.find(
 {},
 { name: 1, age: 1 }
)

Hide email:

db.manapis.find(
 {},
 { email: 0 }
)
17. Date Query

Users created today:

db.manapis.find({
  date: {
    $gte: new Date("2026-06-12")
  }
})
18. Complex Interview Query

Age > 18, country India, hobby Cricket

db.manapis.find({
  age: { $gt: 18 },
  country: "India",
  hobbies: "Cricket"
})
19. Search API Query (Most Common)
db.manapis.find({
  $or: [
    { name: /ju/i },
    { email: /ju/i },
    { country: /ju/i }
  ]
})

Used in:

GET /users?search=ju
20. Advanced REST API Filter
db.manapis.find({
  age: { $gte: 18 },
  country: "India",
  gender: "Male",
  hobbies: "Cricket",
  isEligible: true
})
.sort({ age: -1 })
.skip(0)
.limit(10)

This combines:

Filtering
Searching
Sorting
Pagination