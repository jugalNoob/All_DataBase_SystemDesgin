🟢 MongoDB Query Operators

11. What is $gt?

Greater than.

Example:

Find users age > 20

User.find({
age:{
$gt:20
}
})


12. What is $gte?

Greater than or equal.

Example:

{
age:{
$gte:20
}
}

Means:

age >= 20


13. What is $lt?

Less than.

Example:

{
age:{
$lt:30
}
}

Means:

age < 30


14. What is $lte?

Less than or equal.

Example:

{
age:{
$lte:30
}
}

Means:

age <= 30


15. What is $eq?

Equal.

Example:

{
status:{
$eq:"active"
}
}

Same as:

{

status:"active"

}



16. What is $ne?

Not equal.

Example:

{
status:{
$ne:"blocked"
}
}


Find users whose
 status is not blocked.

 

17. What is $in?

Matches any value from array.

Example:

{

role:{

$in:[
"admin",
"user"
]
}
}

Find:

admin OR user


18. What is $nin?

Not in array.

Example:

{
role:{
$nin:[
"admin",
"guest"
]
}
}

Exclude these roles.

19. What is $and?

All conditions must match.

Example:

{
$and:[
{
age:26
},
{
city:"Jammu"
}
]
}

Means:

age=26 AND city=Jammu


20. What is $or?

Any condition can match.

Example:

{
$or:[
{
age:26
},
{
city:"Jammu"
}
]
}

Means:

age=26 OR city=Jammu


21. What is $not?

Negates condition.

Example:

{
age:{
$not:{
$gt:30
}
}
}

Means:

age is NOT greater than 30


22. What is $exists?

Checks field existence.

Example:

Find users having phone field:

{
phone:{
$exists:true
}
}


23. What is $regex?

Pattern matching.

Example:

Find names starting with J:

{
name:{
$regex:"^J"
}
}

Matches:

Jugal
John


24. Difference between $in and $or
$in

Same field multiple values:

{
role:{
$in:[
"admin",
"user"
]
}
}

Equivalent:

role = admin OR role = user
$or

Different fields:

{
$or:[
{
age:20
},
{
city:"Jammu"
}
]
}


25. find() vs Aggregation
find()

Simple queries.

Example:

User.find({
age:26
})
Aggregation

Used for complex data processing.

Example:

Group data
Join collections
Calculate values

Example:

User.aggregate([
{
$group:{
_id:"$city",
count:{
$sum:1
}
}
}
])