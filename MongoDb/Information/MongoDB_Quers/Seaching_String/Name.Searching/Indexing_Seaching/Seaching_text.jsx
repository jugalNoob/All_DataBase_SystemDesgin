1. Single Word
db.searchings.find({
  $text: {
    $search: "apple"
  }
})
2. Multiple Words (OR)

Returns documents containing apple or iphone.

db.searchings.find({
  $text: {
    $search: "apple iphone"
  }
})
3. Exact Phrase

Search for the exact phrase.

db.searchings.find({
  $text: {
    $search: "\"Apple iPhone\""
  }
})
4. Exclude a Word

Find documents containing apple but not iphone.

db.searchings.find({
  $text: {
    $search: "apple -iphone"
  }
})
5. Include and Exclude
db.searchings.find({
  $text: {
    $search: "apple laptop -iphone"
  }
})
6. Sort by Relevance Score
db.searchings.find(
  {
    $text: {
      $search: "apple"
    }
  },
  {
    score: {
      $meta: "textScore"
    }
  }
).sort({
  score: {
    $meta: "textScore"
  }
})
7. Show Name and Score Only
db.searchings.find(
  {
    $text: {
      $search: "apple"
    }
  },
  {
    name: 1,
    score: {
      $meta: "textScore"
    }
  }
)
8. Search + Price Filter
db.searchings.find({
  $text: {
    $search: "apple"
  },
  price: {
    $gte: 50000
  }
})
9. Search + Category
db.searchings.find({
  $text: {
    $search: "apple"
  },
  category: "Mobile"
})
10. Search + Availability
db.searchings.find({
  $text: {
    $search: "iphone"
  },
  isAvailable: true
})
11. Aggregation with $text
db.searchings.aggregate([
  {
    $match: {
      $text: {
        $search: "apple"
      }
    }
  },
  {
    $project: {
      name: 1,
      brand: 1,
      score: {
        $meta: "textScore"
      }
    }
  },
  {
    $sort: {
      score: {
        $meta: "textScore"
      }
    }
  }
])
12. Search Multiple Product Types
db.searchings.find({
  $text: {
    $search: "iphone macbook samsung"
  }
})