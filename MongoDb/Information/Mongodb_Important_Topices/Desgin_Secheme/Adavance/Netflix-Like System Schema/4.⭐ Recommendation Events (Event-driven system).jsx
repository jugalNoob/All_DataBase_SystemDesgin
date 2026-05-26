⭐ Recommendation Events (Event-driven system)
UserEvent {
  _id: ObjectId,
  userId: ObjectId,
  contentId: ObjectId,

  eventType: "view" | "pause" | "like" | "skip",

  timestamp: Date
}
