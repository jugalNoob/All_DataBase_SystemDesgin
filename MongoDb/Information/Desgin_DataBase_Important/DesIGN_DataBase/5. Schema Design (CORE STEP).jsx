5. Schema Design (CORE STEP)
Example (Instagram in MongoDB style)
Users
{
  _id: ObjectId,
  name: "Jugal",
  email: "test@gmail.com",
  followers: [],
  following: []
}
Posts
{
  _id: ObjectId,
  userId: ObjectId,
  imageUrl: "...",
  caption: "...",
  createdAt: Date
}
Likes
{
  postId: ObjectId,
  userId: ObjectId,
  createdAt: Date
}