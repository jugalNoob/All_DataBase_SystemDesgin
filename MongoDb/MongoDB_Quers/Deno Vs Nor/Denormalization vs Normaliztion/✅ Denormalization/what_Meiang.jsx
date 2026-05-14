Denormalization in MongoDB – Simple Meaning

Denormalization = Storing related data together in one place to make reading faster.

Instead of splitting data into many collections (tables),
 you put related info inside one document.
This makes it faster to get all the data
 at once, but can use more space.

Example:

Instead of two collections:

Users

{ "_id": 1, "name": "Alice" }


Orders

{ "_id": 101, "user_id": 1, "product": "Book" }


We denormalize by putting orders inside the user document:

{
  "_id": 1,
  "name": "Alice",
  "orders": [
    { "order_id": 101, "product": "Book" },
    { "order_id": 102, "product": "Pen" }
  ]
}


✅ Now, you can get Alice and all
 her orders in one query.

❌ But if Alice’s name changes, you need to update
all places where it appears.

So in short:

Denormalization in MongoDB = putting all related data in
 one document to make reading faster.