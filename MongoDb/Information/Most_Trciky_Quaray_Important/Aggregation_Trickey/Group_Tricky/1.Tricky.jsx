1.
Before $group
{ name: "Jugal", age: 26 }
{ name: "Ram", age: 22 }
{ name: "John", age: 30 }
After $group

MongoDB creates:

{ _id: 26 }
{ _id: 22 }
{ _id: 30 }

Notice: there is no age field anymore.


db.manapis.aggregate([
  { $group: { _id: "$age" } },
  { $sort: { _id: 1 } },
  { $limit: 5 }
])


2.


db.manapis.aggregate([
  {
    $group: {
      _id: "$country",
      addtoset: { $addToSet: "$age" }
    }
  },
  {
    $project: {
      _id: 1,
      addtoset: {
        $sortArray: {
          input: "$addtoset",
          sortBy: 1
        }
      }
    }
  }
])




1. $match In Make Group 

db.manapis.aggregate([{$match:{age:{$in:[10 , 18 , 20]}}}
   ,{$group:{_id:null , couns:{$sum:1} , AVG:{$avg:'$age'}}}])

   Top 5 Highest Spending Customers


db.orders.aggregate([
  {
    $group: {
      _id: "$userId",
      totalSpent: { $sum: "$amount" }
    }
  },
  {
    $sort: { totalSpent: -1 }
  },
  {
    $limit: 5
  }
])
Asked as:

Show me the top customers by revenue.


1 . 
Latest Order Per User

db.manapis.aggregate([{$sort:{age:-1}}  
  ,{$project:{_id:0,name:1,age:1}}])


  

db.orders.aggregate([
  {
    $sort: {
      createdAt: -1
    }
  },
  {
    $group: {
      _id: "$userId",
      latestOrder: {
        $first: "$$ROOT"
      }
    }
  }
])




Level 5 (Senior)

Total Revenue Per Month

db.orders.aggregate([
  {
    $group: {
      _id: {
        month: { $month: "$createdAt" },
        year: { $year: "$createdAt" }
      },
      revenue: {
        $sum: "$amount"
      }
    }
  }
])

Real-world:

Dashboard
Analytics
Reports



db.manapis.aggregate([
  {
    $addFields: {
      birthDate: {
        $dateFromString: {
          dateString: "$birthDate"
        }
      }
    }
  },
  {
    $group: {
      _id: { $month: "$birthDate" },
      totalPeople: { $sum: 1 }
    }
  }
])




1 .get Brithday Party ::::::::

db.manapis.aggregate([
  {
    $addFields: {
      birthDate: {
        $dateFromString: {
          dateString: "$birthDate"
        }
      }
    }
  },
  {
    $group: {
      _id: { $month: "$birthDate" },
      totalPeople: { $sum: 1 }
    }
  }
])



Average Order Value



db.orders.aggregate([
  {
    $group: {
      _id: null,
      avgOrder: {
        $avg: "$amount"
      }
    }
  }
])


db.manapis.aggregate([
  {
    $match: {
      age: { $gte: 18 }
    }
  },
  {
    $group: {
      _id: null,
      avgAge: { $avg: "$age" }
    }
  }
])