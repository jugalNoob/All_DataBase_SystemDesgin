[
  { "_id": 0, "count": 1 },        // age 0 ≤ x < 30 → Alice
  { "_id": 30, "count": 1 },       // age 30 ≤ x < 40 → Bob
  { "_id": "Other", "count": 1 }   // age ≥ 40 → Charlie
]


⚠ Key Points:
$bucket requires numeric groupBy field if using numeric boundaries.
The _id in the result is the lower boundary of the bucket (or the default value for the default bucket).
$avg calculates average of the field inside the bucket, you can use $sum, $min, $max, $push, etc.
Boundaries are inclusive of lower bound, exclusive of upper bound.

If you want, I can make a full “real-world HR dashboard style query” with:

Age buckets
Count of people
Average age
Max & Min age
Bucket names

This will give you a production-ready example.




db.manapis.aggregate([{$bucket:{groupBy:'$age' ,
     boundaries:[0 , 30 , 40] ,
      default:'null' , 
      output:{count:{$avg:'$age'}}}}])




      db.manapis.aggregate([
  {
    $bucket: {
      groupBy: '$age',
      boundaries: [0, 30, 40],
      default: 'Other',
      output: {
        totalPeople: { $sum: 1 },
        avgAge: { $avg: '$age' },
        maxAge: { $max: '$age' },
        minAge: { $min: '$age' }
      }
    }
  }
])



db.manapis.aggregate([{$bucket:{groupBy:'$age', boundaries:[0 , 30 , 40] , default:null, output:{count:{$sum:1} , minaage:{$min:'$age'} , maxgae:{$max:'$age'} , avage:{$avg:'$age'}}}}])


2:: 
db.manapis.aggregate([
  {
    $bucket: {
      groupBy: '$age',
      boundaries: [0, 30, 40],
      default: 'Other',
      output: { avgAge: { $avg: '$age' } }
    }
  },
  {
    $addFields: {
      ageGroup: {
        $switch: {
          branches: [
            { case: { $eq: ["$_id", 0] }, then: "Young (0-29)" },
            { case: { $eq: ["$_id", 30] }, then: "Adult (30-39)" }
          ],
          default: "Other"
        }
      }
    }
  }
])


