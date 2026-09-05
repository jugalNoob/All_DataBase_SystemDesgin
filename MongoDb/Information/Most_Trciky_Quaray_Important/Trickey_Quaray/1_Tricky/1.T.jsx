//Multi Sort Important :::::::::::::::::::

db.manapis.find().sort({
    age: 1,
    name: 1
}).limit(5)



//Get 18 eq and Then CountDSocument s

db.manapis.countDocuments({
  age: { $eq: 18 }
})



//Between 

db.manapis.find({
  age: {
    $gt: 10,
    $lt: 30
  }
})


These are good beginner/intermediate MongoDB queries, but for interviews, "tricky" queries usually combine multiple operators.

1. Age exists, greater than 18, less than 60


db.manapis.find({
  age: {
    $exists: true,
    $gt: 18,
    $lt: 60
  }
})

db.manapis.find({and:[{age:{$gt:10}} , {age:{$lt:30}}]})

Meaning

18 < age < 60


2. Find users whose age is NOT 18


db.manapis.find({
  age: { $ne: 18 }
})

Meaning

Not Equal

3. Find users whose age is either 20, 25, or 30

db.manapis.find({
  age: { $in: [20, 25, 30] }
})

Meaning

SQL IN (...)

4. Find users whose age is NOT 20, 25, or 30


db.manapis.find({
  age: { $nin: [20, 25, 30] }
})


4.5  :::::::::::::::::::::::

with exists , Types

db.manapis.find({
  age: {
    $gt: 18,
    $exists: true,
    $type: "number"
  }
})


5. Find users with age > 18 AND status = ACTIVE



db.manapis.find({
  age: { $gt: 18 },
  status: "ACTIVE"
})

MongoDB automatically applies AND.

6. Find users with age > 60 OR age < 18


db.manapis.find({
  $or: [
    { age: { $gt: 60 } },
    { age: { $lt: 18 } }
  ]
})
7. Find users whose name starts with J

db.manapis.find({
  name: /^J/
})

Examples:

John
Jack
Jugal
8. Find users whose name ends with a
db.manapis.find({
  name: /a$/
})

Examples:

Anita
Priya
Neha


9. Second Highest Age (Without Aggregation)


db.manapis.find()
  .sort({ age: -1 })
  .skip(1)
  .limit(1)
Interview Question
Highest age?
→ sort(-1).limit(1)

Second highest?

→ sort(-1).skip(1).limit(1)

Third highest?
→ sort(-1).skip(2).limit(1)
10. Update all adults


db.manapis.updateMany(
  { age: { $gte: 18 } },
  { $set: { status: "ADULT" } }
)
11. Delete users younger than 10

db.manapis.deleteMany({
  age: { $lt: 10 }
})
12. Find documents where age field does NOT exists


db.manapis.find({
  age: { $exists: false }
})


db.manapis.distinct('age' , {age:{$exists:true}})

13. Projection Trick Question

db.manapis.find({age:{$gt:10}} , {_id:0,name:1,age:1})


db.manapis.find(
  {},
  {
    _id: 0,
    name: 1,
    age: 1
  }
)


Meaning
Show only:
name
age

Hide:
_id


14. Find users with age between 20 and 30

db.manapis.find({
  age: {
    $gte: 20,
    $lte: 30
  }
})


15. Find users where age is null OR missing


db.manapis.find({
  age: null
})

db.manapis.find({
  age: null
})

This is a famous interview question.

It matches:

{ age: null }

and

{ }

(age field missing)

Very Common Interview Question (Without Aggregation


)
db.manapis.find()
  .sort({ age: -1 })
  .skip(4)
  .limit(1)

Question:
What does this return?

Answer:

5th highest age record

Because:

sort(-1)  => Highest first
skip(4)   => Skip top 4
limit(1)  => Take next one

This type of sort + skip + limit question appears frequently in MongoDB interviews when aggregation is not allowed.