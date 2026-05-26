db.manapis.aggregate([{$facet:[ {match:{age:{$lt:20}}} ,{project:{_id:0 , name:1}} ]}])

db.manapis.aggregate([{$facet:{ matchuser:[{$match:{age:{$lt:20}}}]  , projedxct:[{$project:{_id:0 , name:1}}] }}])


 Key Points About $facet
Each facet is a full aggregation pipeline that runs independently.
Useful for dashboards, analytics, or reports where multiple calculations are needed at once.
Output is always a single document with arrays for each facet.
You can combine $match, $project, $group, $sort, $skip, $limit, $bucket, $bucketAuto inside facets.




db.manapis.aggregate([
  {
    $facet: {
      data: [
        { $sort: { age: 1 } },
        { $skip: 0 },
        { $limit: 10 }
      ],
      totalCount: [
        { $count: "count" }
      ]
    }
  }
])



If you want, I can also show the 5 most important $facet patterns used in real Node.js APIs like:

1️⃣ Pagination + total count
2️⃣ Multi-stat analytics
3️⃣ Filter dashboards
4️⃣ Search results + counts
5️⃣ Category statistics

These are very common i



db.manapis.aggregate([
 {
   $facet:{
     max:[
       { $match:{ age:{ $gt:5 } } },
       { $limit:10 }
     ],
     min:[
       { $match:{ age:{ $lt:20 } } },
       { $limit:10 }
     ]
   }
 }
])





db.manapis.aggregate([{$facet:{maxage:[{$skip:0} , {$limit:10}] , name:[{$count:'counts'}]}}])


db.manapis.aggregate([
 {
   $facet:{
     minAge:[
       {$group:{_id:null , min:{$min:"$age"}}}
     ],
     maxAge:[
       {$group:{_id:null , max:{$max:"$age"}}}
     ],
     totalUsers:[
       {$count:"count"}
     ]
   }
 }
])



$facet:{
  data:[{$skip:0},{$limit:10}],
  total:[{$count:"count"}]
}


{
 "data":[
   {...},
   {...},
   {...}
 ],
 "counts":[
   {"count":50}
 ]
}



{ $match:{active:true}},
 {
   $facet:{
     data:[
       {$skip:20},
       {$limit:10}
     ],
     counts:[
       {$count:"count"}
     ]
   }
 }
])
