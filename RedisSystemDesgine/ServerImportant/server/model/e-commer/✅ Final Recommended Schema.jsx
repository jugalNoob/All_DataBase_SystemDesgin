🔥 3️⃣ BEST PRACTICE (HYBRID DESIGN)

👉 This is what real companies use

✅ Final Recommended Schema
const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product'
            },
            name: String,      // snapshot
            quantity: Number,
            price: Number      // snapshot
        }
    ],

    totalAmount: Number,

    status: {
        type: String,
        enum: ['Processing', 'Shipped', 'Delivered'],
        default: 'Processing'
    }

}, { timestamps: true })

🧠 IMPORTANT INTERVIEW POIN