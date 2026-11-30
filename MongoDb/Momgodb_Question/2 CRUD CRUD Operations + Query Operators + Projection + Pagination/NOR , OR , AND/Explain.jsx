1. Understand the difference

Operator	Meaning	Condition

$and	AND	All conditions must be true

$or	OR	At least one condition must be true

$nor	NOR	All specified conditions must be false

2. $and — both conditions must be true

Find users whose age is at least 18 AND whose country is India.

db.users.find({
  $and: [
    { age: { $gte: 18 } },
    { country: "India" }
  ]
})


Result:
{ name: "Jugal", age: 22, country: "India" }


Rahul is excluded because he is only 17. Aman and John are excluded because they are not from India.
Note: For different fields, you can usually write the simpler query:
db.users.find({
  age: { $gte: 18 },
  country: "India"
})


Both conditions must match.
3. $or — at least one condition must be true
Find users who are from India OR whose age is at least 30.
db.users.find({
  $or: [
    { country: "India" },
    { age: { $gte: 30 } }
  ]
})


Result:
{ name: "Jugal", age: 22, country: "India" }
{ name: "Rahul", age: 17, country: "India" }
{ name: "John", age: 30, country: "UK" }


John matches the age condition. Jugal and Rahul match the country condition.

4. $nor — understand this carefully


$nor returns documents that match none of the specified conditions.


Think of it as:

NOT condition 1 AND NOT condition 2.

For example, find users who are NOT from India AND NOT aged 30 or older.


db.users.find({
  $nor: [
    { country: "India" },
    { age: { $gte: 30 } }
  ]
})


Result:
{ name: "Aman", age: 25, country: "USA" }


Why?
Jugal
Country is India, so one condition is true. Excluded.



Rahul
Country is India, so one condition is true. Excluded.



Aman
Not from India AND age is below 30. Included.



John
Age is 30, so one condition is true. Excluded.



How $nor works internally


Consider this query:


db.users.find({
  $nor: [
    { age: 22 },
    { country: "India" }
  ]
})


MongoDB excludes any document where

 age is 22 or country is India.



Age is 22?	Country is India?	Returned by $nor?


Yes	Yes	No

Yes	No	No

No	Yes	No

No	No	Yes

Only the last row matches $nor.

$nor vs $not

These operators are different:

- $nor combines multiple query conditions and requires none to match.

- $not negates a condition on a field.

Example:

// Users whose age is NOT greater than 18
db.users.find({
  age: { $not: { $gt: 18 } }
})


// Users who are neither from India nor aged 30+
db.users.find({
  $nor: [
    { country: "India" },
    { age: { $gte: 30 } }
  ]
})


Important: $not can also match documents where a field is missing, depending on the query. $nor has its own missing-field behavior, too, so consider missing fields when writing production queries.
5. Remember with a simple trick
- AND: Every condition must match.
- OR: At least one condition must match.
- NOR: No condition may match.
In Boolean logic:
\[
\text{NOR}(A,B)=\neg(A\lor B)
\]

This means NOR is the opposite of OR.