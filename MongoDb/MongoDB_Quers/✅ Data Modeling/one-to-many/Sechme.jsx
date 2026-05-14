⚙️ 1. Database Connection (config/db.js)
const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/shop");
  console.log("MongoDB Connected");
};

module.exports = connectDB;

👤 2. User Model (models/user.model.js)
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true }
});

module.exports = mongoose.model("User", userSchema);

🧾 3. Order Model (models/order.model.js)
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  product: { type: String, required: true }
});

module.exports = mongoose.model("Order", orderSchema);

🎮 4. Controller (Order) (controllers/order.controller.js)
const Order = require("../models/order.model");

// Create Order
exports.createOrder = async (req, res) => {
  const { userId, product } = req.body;

  const order = await Order.create({ userId, product });

  res.json(order);
};

// Get Orders by User (1:N 🔥)
exports.getOrdersByUser = async (req, res) => {
  const userId = req.params.userId;

  const orders = await Order.find({ userId });

  res.json(orders);
};

🌐 5. Routes (routes/order.routes.js)
const express = require("express");
const router = express.Router();
const orderController = require("../controllers/order.controller");

router.post("/order", orderController.createOrder);
router.get("/orders/:userId", orderController.getOrdersByUser);

module.exports = router;
