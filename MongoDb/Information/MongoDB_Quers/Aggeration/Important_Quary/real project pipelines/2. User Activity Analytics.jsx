🚀 2. User Activity Analytics (Netflix / YouTube style)
🎯 Problem

Find:

how many actions per user
last activity time
most active users
📦 Data
{
  userId: 1,
  action: "watch_video",
  createdAt: ISODate()
}
✅ Pipeline
db.activities.aggregate([
  {
    $group: {
      _id: "$userId",
      totalActions: { $sum: 1 },
      lastActivity: { $max: "$createdAt" }
    }
  },
  {
    $sort: { totalActions: -1 }
  }
])
🧠 Real Use
Netflix watch tracking
YouTube engagement ranking
LinkedIn activity score