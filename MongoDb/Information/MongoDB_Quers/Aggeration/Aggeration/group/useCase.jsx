
| System        | Example              |
| ------------- | -------------------- |
| Analytics     | revenue reports      |
| E-commerce    | sales dashboard      |
| Social media  | likes/comments stats |
| Finance       | transaction reports  |
| Admin panel   | grouped metrics      |
| BI dashboards | aggregated data      |




Real-Life Use Cases
1️⃣ E-Commerce Orders

Group orders by city.

{
  _id: "$city",
  totalOrders: { $sum: 1 }
}

Output:

Delhi → 5000 orders
Mumbai → 3000 orders

Used in:

dashboards
analytics
2️⃣ Chat Application

Group messages by room.

{
  _id: "$roomId",
  messages: { $push: "$message" }
}
3️⃣ Sales Analytics

Group by product.

{
  _id: "$productId",
  revenue: { $sum: "$amount" }
}

Used in:

Amazon
Flipkart
Shopify
4️⃣ Student Analytics

Group students by grade.

{
  _id: "$grade",
  students: { $push: "$name" }
}
5️⃣ Notification System

Group notifications by user.

{
  _id: "$userId",
  notifications: { $push: "$message" }
}