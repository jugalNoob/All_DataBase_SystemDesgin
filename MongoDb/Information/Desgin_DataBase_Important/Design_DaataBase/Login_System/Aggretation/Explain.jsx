1. Find + Sort + Skip + Limit (Pagination)
Get first 5 users (Age Ascending)
db.main.find({})
.sort({ age: 1 })
.skip(0)
.limit(5)
Get first 5 users (Age Descending)
db.main.find({})
.sort({ age: -1 })
.skip(0)
.limit(5)
Second Page
db.main.find({})
.sort({ age: 1 })
.skip(5)
.limit(5)
2. Distinct
All unique ages
db.main.distinct("age")
Count unique ages
db.main.distinct("age").length
Unique ages where age >= 18
db.main.distinct(
    "age",
    { age: { $gte: 18 } }
)
3. Date Queries

Suppose

{
    name: "Rahul",
    createdAt: ISODate("2026-07-26T10:30:00Z")
}
Users created in July
db.main.find({
    $expr: {
        $eq: [
            { $month: "$createdAt" },
            7
        ]
    }
})
Users created in 2026
db.main.find({
    $expr: {
        $eq: [
            { $year: "$createdAt" },
            2026
        ]
    }
})
Users created today
let start = new Date();
start.setHours(0,0,0,0);

let end = new Date();
end.setHours(23,59,59,999);

db.main.find({
    createdAt:{
        $gte:start,
        $lte:end
    }
})
4. Count

Total users

db.main.countDocuments()

Adults

db.main.countDocuments({
    age:{
        $gte:18
    }
})

Verified users

db.main.countDocuments({
    verified:true
})
5. Update

Increase login count

db.main.updateOne(
    {
        _id:ObjectId("...")
    },
    {
        $inc:{
            loginCount:1
        }
    }
)

Reset login count

db.main.updateMany(
    {},
    {
        $set:{
            loginCount:0
        }
    }
)
6. Bucket

Group users by age ranges.

db.main.aggregate([
{
    $bucket:{
        groupBy:"$age",
        boundaries:[18,30,50,70],
        default:"70+",
        output:{
            count:{
                $sum:1
            },
            averageAge:{
                $avg:"$age"
            },
            minimumAge:{
                $min:"$age"
            },
            maximumAge:{
                $max:"$age"
            }
        }
    }
}
])

Output

[
 {
   "_id":18,
   "count":40,
   "averageAge":24,
   "minimumAge":18,
   "maximumAge":29
 },
 {
   "_id":30,
   "count":20,
   "averageAge":38,
   "minimumAge":30,
   "maximumAge":49
 }
]