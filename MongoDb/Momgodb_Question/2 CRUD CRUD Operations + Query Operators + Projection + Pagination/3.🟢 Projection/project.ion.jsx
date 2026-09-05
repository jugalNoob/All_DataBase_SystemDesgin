🟢 Projection

26. What is Projection?

Projection controls which fields are returned.

Example:

Document:

{
"name":"Jugal",
"age":26,
"password":"12345"
}

Only return name:

User.find()
.select("name")

Output:

{
"name":"Jugal"
}
27. How to exclude _id?

By default _id appears.

Remove it:

User.find()
.select({
name:1,
_id:0
})

Output:

{
"name":"Jugal"
}
28. select() vs Projection

Both do same work.

Mongoose style:

User.find()
.select("name age")

MongoDB style:

{
projection:{
name:1,
age:1
}
}