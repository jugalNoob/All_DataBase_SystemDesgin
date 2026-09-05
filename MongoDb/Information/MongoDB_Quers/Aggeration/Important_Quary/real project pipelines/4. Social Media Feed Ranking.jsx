🚀 4. Social Media Feed Ranking (Instagram / LinkedIn style)
🎯 Problem
rank posts by engagement
calculate score
📦 Data
{
  likes: 100,
  comments: 20,
  shares: 10
}
✅ Pipeline
db.posts.aggregate([
  {
    $addFields: {
      engagementScore: {
        $add: [
          { $multiply: ["$likes", 1] },
          { $multiply: ["$comments", 2] },
          { $multiply: ["$shares", 3] }
        ]
      }
    }
  },
  {
    $sort: { engagementScore: -1 }
  }
])
🧠 Real Use
Instagram ranking
LinkedIn feed ordering
Twitter trending system