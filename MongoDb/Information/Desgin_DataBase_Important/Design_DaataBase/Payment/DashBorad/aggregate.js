8. But there's an even better approach

You don't actually need countpay in the User collection to calculate payment count.

Your payments collection already contains:

userId

So you can calculate:

How many payments did each user make?

using $group.

db.payments.aggregate([
  {
    $group: {
      _id: "$userId",
      totalPayments: {
        $sum: 1
      }
    }
  }
])

Example:

userId       totalPayments
----------   -------------
User A       5
User B       3
User C       12
9. User + payment count

This is more useful.

db.payments.aggregate([
  {
    $group: {
      _id: "$userId",
      totalPayments: {
        $sum: 1
      }
    }
  },

  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "_id",
      as: "user"
    }
  },

  {
    $unwind: "$user"
  },

  {
    $project: {
      _id: 0,
      userId: "$user._id",
      name: "$user.name",
      email: "$user.email",
      totalPayments: 1
    }
  }
])

Result:

{
  name: "Jugal",
  email: "jugal@gmail.com",
  totalPayments: 7
}



10. How much money has each user paid?

Very useful payment query:

db.payments.aggregate([
  {
    $match: {
      status: "SUCCESS"
    }
  },

  {
    $group: {
      _id: "$userId",

      totalAmount: {
        $sum: "$amount"
      },

      paymentCount: {
        $sum: 1
      }
    }
  }
])

Example:

User Jugal
   │
   ├── Payment ₹500
   ├── Payment ₹1,000
   ├── Payment ₹2,000
   └── Payment ₹500
          │
          ▼
Total = ₹4,000
Count = 4
11. Top 5 users by total payment

This is a very good MongoDB aggregation exercise:

db.payments.aggregate([
  {
    $match: {
      status: "SUCCESS"
    }
  },

  {
    $group: {
      _id: "$userId",

      totalAmount: {
        $sum: "$amount"
      },

      paymentCount: {
        $sum: 1
      }
    }
  },

  {
    $sort: {
      totalAmount: -1
    }
  },

  {
    $limit: 5
  }
])

This means:

SUCCESS payments
      ↓
GROUP by user
      ↓
SUM amount
      ↓
SORT highest → lowest
      ↓
TOP 5



12. Payment dashboard query

You can also create a dashboard:

db.payments.aggregate([
  {
    $facet: {

      pending: [
        {
          $match: {
            status: "PENDING"
          }
        },
        {
          $count: "total"
        }
      ],

      success: [
        {
          $match: {
            status: "SUCCESS"
          }
        },
        {
          $count: "total"
        }
      ],

      failed: [
        {
          $match: {
            status: "FAILED"
          }
        },
        {
          $count: "total"
        }
      ],

      refunded: [
        {
          $match: {
            status: "REFUNDED"
          }
        },
        {
          $count: "total"
        }
      ],

      revenue: [
        {
          $match: {
            status: "SUCCESS"
          }
        },
        {
          $group: {
            _id: null,
            total: {
              $sum: "$amount"
            }
          }
        }
      ]
    }
  }
])

You could get a dashboard like:

Payment Dashboard
────────────────────────
Pending     : 12
Success     : 850
Failed      : 31
Refunded    : 8
Revenue     : ₹5,42,000
One final schema correction

Change:

ref: "Usermessage"

to:

ref: "User"

and change:

countpay: {
  type: Number,
  unique: true,
  default: 0
}

to:

countpay: {
  type: Number,
  default: 0
}

Although for most systems, I'd calculate payment count from payments with $group rather than maintaining countpay, unless you specifically need a denormalized counter for very fast reads.