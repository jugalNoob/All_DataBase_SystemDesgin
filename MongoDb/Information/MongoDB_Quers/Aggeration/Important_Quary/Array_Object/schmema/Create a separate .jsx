const reviewSchema = new mongoose.Schema({
    user: String,
    rating: Number,
    comment: String
});

const productSchema = new mongoose.Schema({
    name: String,
    brand: String,
    reviews: [reviewSchema]
});

module.exports = mongoose.model('Product', productSchema);