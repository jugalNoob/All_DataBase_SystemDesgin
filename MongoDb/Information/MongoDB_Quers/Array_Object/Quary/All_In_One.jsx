1. Array search
db.products.find({
  "reviews.user": "Jugal"
})
2. $elemMatch
db.products.find({
  reviews: {
    $elemMatch: {
      user: "Jugal",
      rating: 5
    }
  }
})
3. $filter
db.products.aggregate([
  {
    $project: {
      reviews: {
        $filter: {
          input: "$reviews",
          as: "review",
          cond: {
            $gte: ["$$review.rating", 4]
          }
        }
      }
    }
  }
])
4. $map
db.products.aggregate([
  {
    $project: {
      colors: {
        $map: {
          input: "$variants",
          as: "variant",
          in: "$$variant.color"
        }
      }
    }
  }
])
5. $unwind
db.products.aggregate([
  {
    $unwind: "$variants"
  }
])
6. Date operators
db.products.aggregate([
  {
    $project: {
      year: {
        $year: "$launchDate"
      },
      month: {
        $month: "$launchDate"
      }
    }
  }
])
7. $group
db.products.aggregate([
  {
    $group: {
      _id: "$brand",
      totalProducts: {
        $sum: 1
      }
    }
  }
])
8. $setWindowFields
db.products.aggregate([
  {
    $setWindowFields: {
      sortBy: {
        price: 1
      },
      output: {
        rank: {
          $rank: {}
        }
      }
    }
  }
])
9. $shift
db.products.aggregate([
  {
    $setWindowFields: {
      sortBy: {
        price: 1
      },
      output: {
        previousPrice: {
          $shift: {
            output: "$price",
            by: -1
          }
        }
      }
    }
  }
])
10. $denseRank
db.products.aggregate([
  {
    $setWindowFields: {
      sortBy: {
        price: 1
      },
      output: {
        denseRank: {
          $denseRank: {}
        }
      }
    }
  }
])