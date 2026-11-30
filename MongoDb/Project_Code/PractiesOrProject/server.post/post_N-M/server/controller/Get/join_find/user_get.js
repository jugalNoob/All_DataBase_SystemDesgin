
import {orders} from '../../../model/order_Schema/order.js'
// Create Order


//#endregion// Get Orders by User (1:N 🔥)
  export const getOrdersByUser = async (req, res) => {
  const userId = req.params.userId;
const data = await orders.find().populate("userId");
res.json(data);
  res.json(orders);
};