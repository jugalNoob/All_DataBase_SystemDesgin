db.products.insertOne({

    name: "iPhone 16",

    brand: "Apple",
    
    reviews: [
        {
            user: "Jugal",
            rating: 5,
            comment: "Excellent"
        },
        {
            user: "Rahul",
            rating: 4,
            comment: "Good"
        }
    ]
})