1️⃣ Basic $facet – Multiple pipelines in parallel

db.manapis.aggregate([
  {
    $facet: {
      young: [
        { $match: { age: { $lt: 20 } } }
      ],
      adults: [
        { $match: { age: { $gte: 20, $lt: 40 } } }
      ],
      seniors: [
        { $match: { age: { $gte: 40 } } }
      ]
    }
  }
])


What it does:

Runs three pipelines at once, creating three arrays:


young → people <20
adults → people 20–39
seniors → people 40+

Real-life use case:

HR dashboard showing employees split into
 age groups in one query.


2️⃣ $facet with $project – Select specific fields per pipeline


2️⃣ $facet with $project – Select specific fields per pipeline
db.manapis.aggregate([
  {
    $facet: {
      onlyNames: [
        { $project: { _id: 0, name: 1 } }
      ],
      nameAndAge: [
        { $project: { _id: 0, name: 1, age: 1 } }
      ]
    }
  }
])


What it does:

Runs two pipelines:
onlyNames → only name field
nameAndAge → name + age fields

Real-life use case:

Reporting: show a summary table vs. detailed table at the same time.




3️⃣ $facet with $sort and $limit – Top N queries
db.manapis.aggregate([
  {
    $facet: {
      youngestThree: [
        { $sort: { age: 1 } },
        { $limit: 3 }
      ],
      oldestThree: [
        { $sort: { age: -1 } },
        { $limit: 3 }
      ]
    }
  }
])


What it does:

youngestThree → top 3 youngest people
oldestThree → top 3 oldest people

Real-life use case:

Analytics dashboards: show top 3 youngest and oldest employees in one query.



4️⃣ $facet with $group – Aggregations in parallel
db.manapis.aggregate([
  {
    $facet: {
      averageAge: [
        { $group: { _id: null, avgAge: { $avg: "$age" } } }
      ],
      totalCount: [
        { $count: "totalEmployees" }
      ],
      maxAge: [
        { $group: { _id: null, maxAge: { $max: "$age" } } }
      ]
    }
  }
])


What it does:

Runs three analytics pipelines at once:
averageAge → average of age
totalCount → total number of documents
maxAge → maximum age

Real-life use case:

Dashboard summary stats in one query, instead of running 3 separate queries.



5️⃣ $facet with $skip and $limit – Pagination + Summary


5️⃣ $facet with $skip and $limit – Pagination + Summary
db.manapis.aggregate([
  {
    $facet: {
      page1: [
        { $sort: { age: 1 } },
        { $skip: 0 },
        { $limit: 5 }
      ],
      page2: [
        { $sort: { age: 1 } },
        { $skip: 5 },
        { $limit: 5 }
      ],
      totalCount: [
        { $count: "totalEmployees" }
      ]
    }
  }
])


What it does:

page1 → first 5 documents sorted by age
page2 → next 5 documents
totalCount → total number of documents

Real-life use case:

Pagination in dashboards, with summary metrics (all in one query).


✅ Key Points About $facet
Each facet is a full aggregation pipeline that runs independently.
Useful for dashboards, analytics, or reports where multiple calculations are needed at once.
Output is always a single document with arrays for each facet.
You can combine $match, $project, $group, $sort, $skip, $limit, $bucket, $bucketAuto inside facets.


1::
db.manapis.aggregate([{$facet:{ skip:[{$skip:1} ,
     {$sort:{age:1}} , {$limit:5}]  ,
     limit:[{$count:'age'}]}}])



2:::
     db.manapis.aggregate([{$facet:{matches:[ {$match:{age:{$lt:20}}} ]  , names:[{$project:{_id:0 ,name:1 , age:1}}]}}])


3::
db.manapis.aggregate([{$facet:{ matchuser:[{$match:{age:{$lt:20}}}]  , projedxct:[{$project:{_id:0 , name:1}}] }}])


5::
db.manapis.aggregate([{$facet:{ limit:[{$limit:5} , {$sort:{age:1}}]  ,  aggres:[{$project:{_id:0 , name:1}}]} }])




4::
db.manapis.aggregate([
  {
    $facet: {
      skippedSorted: [
        { $sort: { age: 1 } },
        { $skip: 1 }
      ],
      topFive: [
        { $sort: { age: 1 } },
        { $limit: 5 }
      ]
    }
  }
])



5::

db.manapis.aggregate([
  { $match: { age: { $lt: 20 } } },        // Stage 1: filter documents
  { $project: { _id: 0, name: 1, age: 1 } } // Stage 2: select fields
])




db.products.aggregate([
  {
    $facet: {

      cheapProducts: [
        { $match: { price: { $lt: 1000 } } }
      ],

      expensiveProducts: [
        { $match: { price: { $gt: 5000 } } }
      ],

      averagePrice: [
        {
          $group: {
            _id: null,
            avg: { $avg: "$price" }
          }
        }
      ]
    }
  }
])