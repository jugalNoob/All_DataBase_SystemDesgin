Login System Analytics (Real-World Aggregation)

Suppose each user document is:

{
    name:"Jugal",
    age:24,
    country:"India",
    verified:true,
    loginCount:10,
    role:"Admin",
    createdAt:ISODate(),
    lastLogin:ISODate()
}
1. Total Users
db.main.aggregate([
{
    $count:"Total Users"
}
])
2. Verified vs Unverified Users


db.main.aggregate([
{
    $group:{
        _id:"$verified",
        users:{
            $sum:1
        }
    }
}
])
3. Users Per Country


db.main.aggregate([
{
    $group:{
        _id:"$country",
        total:{
            $sum:1
        }
    }
},
{
    $sort:{
        total:-1
    }
}
])
4. Average Login Count


db.main.aggregate([
{
    $group:{
        _id:null,
        averageLogin:{
            $avg:"$loginCount"
        }
    }
}
])


5. Top 10 Active Users


db.main.aggregate([
{
    $sort:{
        loginCount:-1
    }
},
{
    $limit:10
}
])
6. Admin Count


db.main.aggregate([
{
    $match:{
        role:"Admin"
    }
},
{
    $count:"Admins"
}
])


7. New Users Every Month
db.main.aggregate([
{
    $group:{
        _id:{
            year:{
                $year:"$createdAt"
            },
            month:{
                $month:"$createdAt"
            }
        },
        users:{
            $sum:1
        }
    }
},
{
    $sort:{
        "_id.year":1,
        "_id.month":1
    }
}
])


8. Login Distribution by Age


db.main.aggregate([
{
    $group:{
        _id:"$age",

        totalLogin:{

            $sum:"$loginCount"

        }
    }
},
{
    $sort:{
        _id:1
    }
}
])


9. Last Login in Last 7 Days

let last7 = new Date();

last7.setDate(last7.getDate()-7);

db.main.find({
    lastLogin:{
        $gte:last7
    }
})


