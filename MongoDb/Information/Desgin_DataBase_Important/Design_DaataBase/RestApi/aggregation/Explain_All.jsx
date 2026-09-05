db.ui.find({ name:/juga/i })
db.ui.find({name:/^.{4}$/i})
db.ui.find({name:/^.{4,}/i})


     
     // User data :::::::::::::::::::: 
      users: [
        $match:{
          age:{ $gte:18  , exist:true , type:'number'},
          eq:[{status:true}]
        },

        
        {


          $project: {
            _id: 1,
            name: 1,
            age: 1,
            status: 1
          }
        }
      ],


1 . :::::::::: :::::::::::::: 

      // Total count full count 

      totalCount: [
        {
          $count: "fullapi"
        }
      ],


2 . ::::::::::::::::: 

// Max number 
//Min Number 
// Avg Avg all Number 
//Count all Age 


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


      [
  { name: "A", age: 20 },
  { name: "B", age: 25 },
  { name: "C", age: 30 },
  { name: "D", age: 35 }
]

[
  {
    _id: null,
    minAge: 20,
    maxAge: 35,
    avgAge: 27.5,
    totalUsers: 4
  }
]



3 . :::::::::  ::::::::::: 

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
      ]

MongoDB creates these buckets:

18 ≤ age < 30
30 ≤ age < 50
50+ (because of default)


| Bucket       | Range             | Count | Min | Max |
| ------------ | ----------------- | ----: | --: | --: |
| `_id: 18`    | **18 ≤ age < 30** |     3 |  20 |  28 |
| `_id: 30`    | **30 ≤ age < 50** |     2 |  35 |  42 |
| `_id: "50+"` | **age ≥ 50**      |     2 |  51 |  60 |

[
  {
    "_id": 18,
    "count": 3,
    "minAge": 20,
    "maxAge": 28,
    "users": [
      { "name": "A", "age": 20 },
      { "name": "B", "age": 22 },
      { "name": "C", "age": 28 }
    ]
  }
]



4 . ::::::::::: :::::::::::  


      // First 5 users
      firstFive: [
        { $sort: { age: 1 } },
        { $limit: 5 }
      ],



5. :::::::::::: :::::::::::::::: 


  lastFive: [
        { $sort: { age: -1 } },
        { $limit: 5 }
      ],

6. ::::::::::::::: ::::::::::::::



   uniqueAges: [
        {
          $group: {
            _id: "$age"
          }
        }
      ]


      [
  { name: "A", age: 20 },
  { name: "B", age: 20 },
  { name: "C", age: 25 },
  { name: "D", age: 30 },
  { name: "E", age: 30 }
]

Output:
[
  { "_id": 20 },
  { "_id": 25 },
  { "_id": 30 }
]

Notice that 20 and 30 appear only once. 
So duplicates are removed.


6 . 1 :::::::::::::::::: 

If you want to know how many times each age occurs

uniqueAges: [
  {
    $group: {
      _id: "$age",
      count: { $sum: 1 }
    }
  }
]

[
  { "_id": 20, "count": 2 },
  { "_id": 25, "count": 1 },
  { "_id": 30, "count": 2 }
]


7. ::::::::::: :::::::::::::: 

   uniqueAges: [
        {
          $group: {
            _id: "$age"
          }
        }
        ,{$count:'countduplate'}
      ]

    db.mans.distinc('age' , {age:{$gte:18}})


  8 . :::::::::::: :::::::::::::: 

  if you want all documents grouped by age

uniqueAges: [
  {
    $group: {
      _id: "$age",
      users: { $push: "$$ROOT" }
    }
  }
]

Output:

[
  {
    "_id": 20,
    "users": [
      { "name": "A", "age": 20 },
      { "name": "B", "age": 20 }
    ]
  }
]