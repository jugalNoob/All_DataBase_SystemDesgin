Example Dataset
[
  { name: "A", amount: 100, day: 1 },
  { name: "B", amount: 200, day: 2 },
  { name: "C", amount: 300, day: 3 }
]



db.sales.aggregate([
  {
    $setWindowFields: {
      sortBy: { day: 1 },

      output: {
        runningTotal: {
          $sum: "$amount",

          window: {
            documents: ["unbounded", "current"]
          }
        }
      }
    }
  }
])




[
  {
    name: "A",
    amount: 100,
    runningTotal: 100
  },

  {
    name: "B",
    amount: 200,
    runningTotal: 300
  },

  {
    name: "C",
    amount: 300,
    runningTotal: 600
  }
]



2..toExponential.apply

db.orders.aggregate([

  {
    $match: {
      status: "PAID"
    }
  },

  {
    $project: {
      amount: 1,
      country: 1,
      createdAt: 1
    }
  },

  {
    $setWindowFields: {

      partitionBy: "$country",

      sortBy: {
        createdAt: 1
      },

      output: {

        runningRevenue: {

          $sum: "$amount",

          window: {
            documents: [
              "unbounded",
              "current"
            ]
          }
        }
      }
    }
  }
])


3..toExponential.apply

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