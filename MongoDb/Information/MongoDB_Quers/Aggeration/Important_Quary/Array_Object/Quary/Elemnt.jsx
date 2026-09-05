This can match different array elements.

Example

[
 {user:"Jugal",rating:2},
 {user:"Rahul",rating:5}
]

MongoDB still returns the document because each condition matched somewhere in the array.

Correct

Use $elemMatch


db.objectarray.find({ timers: { $elemMatch:{ hours:5 , status:'Completed'  } } })


Now both conditions must match the same object.





9. Return only matching review


db.products.find(
{
    reviews: {
        $elemMatch: {
            rating: 5
        }
    }
},
{
    reviews: {
        $elemMatch: {
            rating: 5
        }
    }
}
)

Only the first matching review is returned.