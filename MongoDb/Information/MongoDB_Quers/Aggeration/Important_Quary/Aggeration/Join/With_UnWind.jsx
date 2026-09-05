db.messages.aggregate([
  {
    $lookup: {
      from: "usermessages",
      localField: "from",
      foreignField: "_id",
      as: "sender"
    }
  },
  {
    $unwind: "$sender"
  },
  {
    $lookup: {
      from: "usermessages",
      localField: "to",
      foreignField: "_id",
      as: "receiver"
    }
  },
  {
    $unwind: "$receiver"
  },{$limit:1}
])




Step 1: Your original messages document
{
  from: ObjectId("111"),
  to: ObjectId("222"),
  message: "Hi"
}
Step 2: After the first $lookup
{
  $lookup: {
    from: "usermessages",
    localField: "from",
    foreignField: "_id",
    as: "sender"
  }
}

MongoDB searches the usermessages collection.

Suppose it finds:

{
  _id: ObjectId("111"),
  name: "Jugal",
  email: "jugal@gmail.com"
}

MongoDB always puts the result inside an array.

Result:

{
  from: ObjectId("111"),
  message: "Hi",
  sender: [
    {
      _id: ObjectId("111"),
      name: "Jugal",
      email: "jugal@gmail.com"
    }
  ]
}

Notice:

sender
   │
   ▼
[
   { user }
]

It is still an array, even though only one user matched.

Why does $lookup always return an array?

Because there can be:

0 matching documents
1 matching document
many matching documents

MongoDB uses one consistent format: an array.

Examples:

0 matches
sender: []
1 match
sender: [
  { name: "Jugal" }
]
3 matches
sender: [
  { name: "Jugal" },
  { name: "Rahul" },
  { name: "Karan" }
]
What does $unwind do?

Now run:

{
  $unwind: "$sender"
}

MongoDB says:

"Take every element inside sender and create a separate document."

Since there is only one element, it becomes:

Before:

sender: [
   {
      name: "Jugal"
   }
]

After:

sender:
{
   name: "Jugal"
}

The array disappears.

Visual representation

Without $unwind

Document

sender
 │
 ▼
[
   {
      name: "Jugal"
   }
]

With $unwind

Document

sender
 │
 ▼
{
   name: "Jugal"
}
If there are multiple users

Suppose (for illustration) the lookup returns:

sender: [
   { name: "Jugal" },
   { name: "Rahul" },
   { name: "Amit" }
]

Without $unwind

One document:

{
   sender: [
      {name:"Jugal"},
      {name:"Rahul"},
      {name:"Amit"}
   ]
}

With $unwind

MongoDB creates three documents.

Document 1

{
   sender:{
      name:"Jugal"
   }
}

Document 2

{
   sender:{
      name:"Rahul"
   }
}

Document 3

{
   sender:{
      name:"Amit"
   }
}

So $unwind can increase the number of documents.

In your case

Your lookup is matching by _id.

Since _id is unique, MongoDB can find at most one document.

So:

Without $unwind

sender: [
   {
      name:"Jugal"
   }
]

With $unwind

sender:{
   name:"Jugal"
}

Only the data type changes:

Without $unwind	With $unwind
sender is an array	sender is an object
Access as sender[0].name	Access as sender.name
Number of documents stays the same	Number of documents may increase if the array has multiple elements
When should you use $unwind?

Use $unwind when:

You want to treat each array element as its own document.
You know the array should contain only one item (such as a lookup by _id) and you'd rather work with an object than a one-element array.
You want to filter, sort, or group based on the fields inside each array element.

If you simply need the lookup results as an array, you can skip $unwind.




:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::


db.messages.aggregate([
  {
    $lookup: {
      from: "usermessages",
      localField: "from",
      foreignField: "_id",
      as: "sender"
    }
  },
 
  {
    $lookup: {
      from: "usermessages",
      localField: "to",
      foreignField: "_id",
      as: "receiver"
    }
  },
{$limit:1}
])