
import {orders} from '../../model/order_Schema/order.js'
// Create Order



import mongoose from "mongoose";

export const createOrder = async (req, res) => {
  try {
    const { userId, product } = req.body;

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: "Invalid userId" });
    }

    const order = await orders.create({ userId, product });

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
