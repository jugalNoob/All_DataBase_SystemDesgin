13. Aggregation

Unwind array.

db.products.aggregate([
{
    $unwind: "$reviews"
}
])

Output

{
 name:"iPhone"
 reviews:{
    user:"Jugal",
    rating:5
 }
}

{
 name:"iPhone"
 reviews:{
    user:"Rahul",
    rating:4
 }
}
14. Search using Aggregation
db.products.aggregate([
{
    $unwind: "$reviews"
},
{
    $match: {
        "reviews.rating": {
            $gte: 4
        }
    }
}
])
15. Compound array search
db.products.find({
    reviews: {
        $elemMatch: {
            user: "Rahul",
            rating: {
                $gte: 4
            }
        }
    }
})
16. Text search inside array objects (MongoDB Atlas Search)

If your documents are:

{
    name: "iPhone",
    reviews: [
        {
            comment: "Very good phone"
        },
        {
            comment: "Excellent battery"
        }
    ]
}

You can search review comments with Atlas Search:

db.products.aggregate([
{
    $search: {
        text: {
            query: "battery",
            path: "reviews.comment"
        }
    }
}
])

This requires M