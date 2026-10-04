🟢 CRUD Operations

CRUD means:

C → Create (Insert data)
R → Read (Find data)
U → Update (Modify data)
D → Delete (Remove data)


Put vs Patch 
New true use in update

1. Difference between create() and save()
create()

Creates and saves document directly.

Example:

await User.create({
 name:"Jugal",
 age:26
})

Flow:

Object

  |
create()

  |
MongoDB

save()

:: --- ---- ----  :: 

First create object, then save.

Example:

const user = new User({
 name:"Jugal",
 age:26
})

await user.save()

Flow:

Object
 |
Document
 |
save()
 |
MongoDB


Difference:


create()	save()

One step	Two steps

Direct insert	Document method

Good for simple insert	Good when modifying before save
Runs save middleware	Runs save middleware


2. Difference between find() and findOne()

find()

Returns multiple documents.

Example:

const users = await User.find({
 age:26
})

Output:

[
 {
 name:"Jugal"
 },
 {
 name:"Rahul"
 }
]

Returns:

Array
findOne()

Returns only first matching document.

Example:

const user =
await User.findOne({
 email:"abc@gmail.com"
})

Output:

{
name:"Jugal"
}

Returns:

Object


3. Difference between findById() 
and findOne()
findById()

Searches by _id.

Example:

User.findById(
"65abc123"
)

Internally:

findOne({
_id:"65abc123"
})
findOne()

Search using any field.

Example:

User.findOne({
email:"abc@gmail.com"
})



4. updateOne() vs findOneAndUpdate()


updateOne()

Updates document but does not return updated document.

Example:

await User.updateOne(
{
email:"abc@gmail.com"
},
{
$set:{
age:27
}
}
)

Response:

{
matchedCount:1,
modifiedCount:1
}
findOneAndUpdate()


Updates and returns document.

Example:

const user =

await User.findOneAndUpdate(
{
email:"abc@gmail.com"
},
{
age:27
},
{
new:true
}
)

Output:

{
name:"Jugal",
age:27
}





5. deleteOne() vs findOneAndDelete()
deleteOne()

Deletes document.

Example:

await User.deleteOne({
email:"abc@gmail.com"
})

Returns:

{
deletedCount:1
}
findOneAndDelete()

Deletes and returns deleted document.

Example:

const user =
await User.findOneAndDelete({
email:"abc@gmail.com"
})

Returns deleted data.

6. What does insertMany() do?

Insert multiple documents at once.

Example:

await User.insertMany([
{
name:"Jugal"
},
{
name:"Rahul"
}
])

Useful for:

Bulk import
Data migration


7. What is replaceOne()?

Replaces the complete document.

Example:

Before:

{
"name":"Jugal",
"age":26,
"city":"Jammu"
}

Query:

replaceOne(
{
name:"Jugal"
},
{
name:"Jugal",
age:27
}
)

After:

{
"name":"Jugal",
"age":27
}

city is removed.



8. What is Upsert?

Upsert means:

Update + Insert


If document exists:


Update

If document does not exist:

Create new document

Example:

await User.updateOne(

{
email:"test@gmail.com"
},

{
$set:{
name:"Jugal"
}
},

{
upsert:true
}

)


Q what is menaing of this?


With new: true


const user = await User.findByIdAndUpdate(
  id,
  { age: 23 },
  { new: true }
);

user contains the document after the update.

Easy way to remember
new: false  → give me OLD document
new: true   → give me NEW/UPDATED document


9. What does deleteMany() do?

Deletes multiple documents.

Example:

await User.deleteMany({
status:"inactive"
})

Deletes all inactive users.

10. countDocuments()

Counts matching documents.

Example:

const count =
await User.countDocuments({
age:26
})

Output:

10