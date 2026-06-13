
1 Aggregate 

1:: Check User  Min age and Max and Avg

db.manapis.aggregate([
  {
    $match: {
      status: "Adult"
    }
  },
  {
    $facet: {

      // User data
      users: [
        {
          $project: {
            _id: 1,
            name: 1,
            age: 1,
            status: 1
          }
        }
      ],

      // Total count
      totalCount: [
        {
          $count: "fullapi"
        }
      ],

      // Min, Max, Avg Age
      ageStats: [
        {
          $group: {
            _id: null,
            minAge: { $min: "$age" },
            maxAge: { $max: "$age" },
            avgAge: { $avg: "$age" }
          }
        }
      ],

      // Age Buckets
      boundariesAge: [
        {
          $bucket: {
            groupBy: "$age",
            boundaries: [18, 30, 50],
            default: "50+",
            output: {
              count: { $sum: 1 },
              maxAge: { $max: "$age" },
              minAge: { $min: "$age" }
            }
          }
        }
      ],

      // First 5 users
      firstFive: [
        { $sort: { age: 1 } },
        { $limit: 5 }
      ],

      // Last 5 users
      lastFive: [
        { $sort: { age: -1 } },
        { $limit: 5 }
      ],

      // Remove duplicate ages
      uniqueAges: [
        {
          $group: {
            _id: "$age"
          }
        }
      ]


// check above 18+ names and status 

db.manapis.aggregate([{$project:{checkname:
    { $cond:{if:{$gt:['$age' ,18]} , 
    then:{$concat:[{$toUpper:'$name'} ,'--' ,
         '$country']}  , else:0} }}}])



db.manapis.aggregate([{$project:{checkname:
    { $cond:{if:{$gt:['$age' ,18]} ,
    
    then:{$toUpper:'$name'} 

    }
  }
])




Why $facet is powerful for REST APIs

Without $facet:

GET /users
GET /users/count
GET /users/stats
GET /users/youngest
GET /users/oldest

➡️ 5 database queries

With $facet:

GET /dashboard

➡️ 1 database query

MongoDB returns:

{
  users: [...],
  totalCount: [{ fullapi: 1000 }],
  ageStats: [{
    minAge: 18,
    maxAge: 60,
    avgAge: 32
  }],
  boundariesAge: [...],
  firstFive: [...],
  lastFive: [...],
  uniqueAges: [...]
}



Interview Answer

Q: Why use $facet?

Answer:

$facet allows running multiple aggregation pipelines on the same 
dataset in a single database call. It is useful for dashboards, 
analytics APIs, admin panels, pagination metadata, counts, statistics,
 and reports because it reduces database round trips and 
 returns all results together.



This is a good intermediate-to-advanced MongoDB
 aggregation pattern that interviewers often like to see.