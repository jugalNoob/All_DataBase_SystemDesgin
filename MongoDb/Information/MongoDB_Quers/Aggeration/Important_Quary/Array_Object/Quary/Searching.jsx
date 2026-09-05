7. Find rating greater than 4
db.products.find({
    "reviews.rating": {
        $gt: 4
    }
})


8. Projection

Only show reviews.

db.products.find(
    {},
    {
        reviews: 1
    }
)




3. Search by object field

Find all products reviewed by Jugal.

db.products.find({
    "reviews.user": "Jugal"
})


MongoDB checks every object inside the array.





4. Search by rating
db.products.find({
    "reviews.rating": 5
})

Output

iPhone 16


5. Multiple conditions (Important)

Wrong

db.products.find({
    "reviews.user": "Jugal",
    "reviews.rating": 5
})


This can match different array elements.

Example

[

 {user:"Jugal",rating:2},
 {user:"Rahul",rating:5}

]

MongoDB still returns the document 
because each condition matched 
somewhere in the array.