Real Company Examples
Instagram
{
  followers: [
    ObjectId("1"),
    ObjectId("2"),
    ObjectId("3")
  ]
}

Index:

db.users.createIndex({
  followers: 1
})

Query:

db.users.find({
  followers: ObjectId("1")
})

Find all users followed by user 1.

E-commerce
{
  tags: [
    "Laptop",
    "Gaming",
    "Electronics"
  ]
}

Index:

db.products.createIndex({
  tags: 1
})

Query:

db.products.find({
  tags: "Gaming"
})
Chat Application
{
  participants: [
    ObjectId("u1"),
    ObjectId("u2")
  ]
}

Index:

db.chats.createIndex({
  participants: 1
})

Query:

db.chats.find({
  participants: ObjectId("u1")
})

Find all chats for a user.