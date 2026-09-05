🚀 5. Real-Time Leaderboard (Gaming / Coding platform)
🎯 Problem
rank users
show top 3
✅ Pipeline
db.users.aggregate([
  {
    $sort: { score: -1 }
  },
  {
    $setWindowFields: {
      sortBy: { score: -1 },
      output: {
        rank: { $rank: {} }
      }
    }
  },
  {
    $limit: 10
  }
])
🧠 Real Use
HackerRank leaderboard
gaming systems
competitive apps