💬 Comments
Comment {
  _id: ObjectId,
  postId: ObjectId,
  userId: ObjectId,

  text: String,
  parentCommentId: ObjectId, // for replies

  createdAt: Date
}