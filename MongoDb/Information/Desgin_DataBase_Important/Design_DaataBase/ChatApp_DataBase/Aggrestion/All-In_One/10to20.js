10. Unread Messages
db.messages.find({
    isRead: false
})
11. Total Unread Messages Per User
db.messages.aggregate([
  {
    $match: {
      isRead: false
    }
  },
  {
    $group: {
      _id: "$receiverId",
      unread: {
        $sum: 1
      }
    }
  }
])
12. Messages Sent Today



db.messages.find({
  $expr: {
    $eq: [
      {
        $dayOfMonth: "$createdAt"
      },
      13
    ]
  }
})



13. Messages Sent This Month


db.messages.find({
  $expr: {
    $eq: [
      {
        $month: "$createdAt"
      },
      7
    ]
  }
})
14. Messages Sent This Year
db.messages.find({
  $expr: {
    $eq: [
      {
        $year: "$createdAt"
      },
      2026
    ]
  }
})
15. Messages Between Two Dates
db.messages.find({
  createdAt: {
    $gte: ISODate("2026-07-01"),
    $lte: ISODate("2026-07-31")
  }
})
16. Search Message Text
db.messages.find({
  message: /hello/i
})

or

db.messages.find({
  message: {
    $regex: "hello",
    $options: "i"
  }
})
17. Count Messages Per Day
db.messages.aggregate([
  {
    $group: {
      _id: {
        day: {
          $dayOfMonth: "$createdAt"
        },
        month: {
          $month: "$createdAt"
        },
        year: {
          $year: "$createdAt"
        }
      },
      total: {
        $sum: 1
      }
    }
  }
])
18. Count Messages Per Month
db.messages.aggregate([
  {
    $group: {
      _id: {
        month: {
          $month: "$createdAt"
        },
        year: {
          $year: "$createdAt"
        }
      },
      total: {
        $sum: 1
      }
    }
  }
])
19. Longest Message
db.messages.aggregate([
  {
    $project: {
      message: 1,
      length: {
        $strLenCP: "$message"
      }
    }
  },
  {
    $sort: {
      length: -1
    }
  },
  {
    $limit: 1
  }
])


20. Average Message Length

db.messages.aggregate([
  {
    $project: {
      length: {
        $strLenCP: "$message"
      }
    }
  },
  {
    $group: {
      _id: null,
      averageLength: {
        $avg: "$length"
      }
    }
  }
])