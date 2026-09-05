1. Schema
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    brand: {
        type: String,
        required: true
    },

    reviews: [
        {
            user: {
                type: String,
                required: true
            },

            rating: {
                type: Number,
                required: true
            },

            comment: {
                type: String
            }
        }
    ]
});

module.exports = mongoose.model('Product', productSchema);

Suppose you have products, and each product has multiple reviews.

{
    _id: ObjectId(),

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
}

The reviews field is an array of objects.