| System          | Example                 |
| --------------- | ----------------------- |
| E-commerce      | orders + users          |
| Social media    | posts + profiles        |
| Finance         | transactions + accounts |
| Chat apps       | messages + sender       |
| Admin dashboard | analytics joins         |




Real-Life Use Cases
1️⃣ E-Commerce (MOST COMMON)
Orders + User Data
orders
users
products
payments

Joined together.

Example:

Amazon
Flipkart
2️⃣ Chat Application

Messages collection:

{
  senderId: 1,
  message: "Hi"
}

Join with users:

Show sender name + profile picture
3️⃣ Social Media

Posts collection:

{
  userId: 5,
  content: "Hello"
}

Lookup:

user profile
comments
likes
4️⃣ School Management
students
courses
teachers

Join:

student + enrolled course
5️⃣ Banking System
transactions
users
accounts

Join user account details.

Most Common Pattern
User + Orders
db.users.aggregate([
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
    }
  }
])
Output
{
  _id:1,
  name:"Jugal",

  orders:[
    { product:"Laptop" },
    { product:"Phone" }
  ]
}
$lookup + $unwind

Because $lookup returns array.

Sometimes convert to object.

{
  $unwind: "$userInfo"
}
Before
userInfo:[{name:"Jugal"}]
After
userInfo:{name:"Jugal"}
Advanced $lookup

Pipeline lookup.

{
  $lookup:{
    from:"orders",
    let:{ userId:"$_id" },

    pipeline:[
      {
        $match:{
          $expr:{
            $eq:["$userId","$$userId"]
          }
        }
      }
    ],

    as:"orders"
  }
}

Used for:

filtering
conditions
advanced joins

Difference Between SQL JOIN and $lookup

| SQL JOIN     | MongoDB `$lookup` |
| ------------ | ----------------- |
| Table join   | Collection join   |
| Returns rows | Returns documents |
| Relational   | Document-based    |


::Performance Considerations

$lookup can become expensive because:

Collection A
     ↓
Search Collection B repeatedly

Without indexes → slow.


::-:: Best Practice

Always index:

foreignField

Example:

users._id
orders.userId




