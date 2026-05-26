Perfect—this is real production-level design 🔥
Let’s build a clean, scalable MongoDB + Mongoose schema for:

👉 User + Orders + Products (with relationships + best practices)

🏗️ 1. System Overview (Relationships)
User → Orders = 1:N
Order → Products = M:N
Product → Orders = M:N
🧠 Design Strategy (VERY IMPORTANT)

| Entity  | Strategy                   |
| ------- | -------------------------- |
| User    | Separate collection        |
| Product | Separate collection        |
| Order   | Reference + embed snapshot |


👉 Why?

Avoid duplication ❌
Fast reads ⚡
Scalable 🚀
👤 2. User Schema
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  country: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", userSchema);

📦 3. Product Schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  category: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", productSchema);

🧾 4. Order Schema (MOST IMPORTANT 🔥)
const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  products: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true } // snapshot price
    }
  ],

  totalAmount: { type: Number, required: true },

  status: {
    type: String,
    enum: ["PLACED", "SHIPPED", "DELIVERED"],
    default: "PLACED"
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);

🔥 Why This Design is Production-Level
✅ 1. Snapshot Pattern
price inside order


👉 Even if product price changes later, order remains correct

✅ 2. Avoid Huge Documents
Products NOT embedded fully
Only required data stored


✅ 3. Scalable Relationships

| Relation          | Type |
| ----------------- | ---- |
| User → Orders     | 1:N  |
| Orders → Products | M:N  |



⚡ 5. Indexing (VERY IMPORTANT 🔥)
// Fast user orders lookup
db.orders.createIndex({ userId: 1 })

// Product search
db.products.createIndex({ name: "text" })

// Category filtering
db.products.createIndex({ category: 1 })

🚀 6. Example Data
👤 User
{
  "_id": "u1",
  "name": "Jugal",
  "email": "jugal@gmail.com"
}

📦 Product
{
  "_id": "p1",
  "name": "iPhone",
  "price": 80000
}

🧾 Order
{
  "userId": "u1",
  "products": [
    {
      "productId": "p1",
      "quantity": 1,
      "price": 80000
    }
  ],
  "totalAmount": 80000,
  "status": "PLACED"
}

🔗 7. Populate (JOIN in MongoDB)
Order.find()
  .populate("userId")
  .populate("products.productId")

🧠 8. Real API Example
Create Order
POST /order

Get User Orders
GET /orders/:userId

⚠️ Common Mistakes (Interview Trap 🚨)

❌ Embed all products inside user
❌ No indexing
❌ No price snapshot
❌ Large arrays (unbounded growth)

🧩 Final Architecture View
User (1) ────< Order >──── (M) Product

🧠 Interview Answer (Perfect 🔥)

In a production system, users, products, and orders are modeled as separate collections. Orders reference users and products using ObjectIds while embedding product details like price as a snapshot to maintain historical accuracy. This ensures scalability, avoids duplication, and provides efficient read/write performance.