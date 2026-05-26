Example — Moving Average
db.sales.aggregate([
  {
    $setWindowFields: {

      sortBy: { day: 1 },

      output: {

        movingAverage: {

          $avg: "$amount",

          window: {
            documents: [-1, 1]
          }
        }
      }
    }
  }
])
Meaning

For each document:

previous + current + next

calculate average.

Example — Ranking
db.players.aggregate([
  {
    $setWindowFields: {

      sortBy: { score: -1 },

      output: {

        rank: {
          $rank: {}
        }
      }
    }
  }
])
Output
Top player = rank 1

Used in:

leaderboards
gaming
analytics
Example — Previous Row
db.sales.aggregate([
  {
    $setWindowFields: {

      sortBy: { day: 1 },

      output: {

        previousAmount: {

          $shift: {
            by: -1,
            output: "$amount"
          }
        }
      }
    }
  }
])

Like SQL:

LAG()