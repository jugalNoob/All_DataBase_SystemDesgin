Real-Life Use Case 2: E-commerce Orders
Data
{
  orderId: 1,
  products: [
    "Laptop",
    "Mouse",
    "Keyboard"
  ]
}
Unwind
db.orders.aggregate([
  { $unwind: "$products" }
])

Output:

{ orderId: 1, products: "Laptop" }
{ orderId: 1, products: "Mouse" }
{ orderId: 1, products: "Keyboard" }

Now you can count product sales:

db.orders.aggregate([
  { $unwind: "$products" },
  {
    $group: {
      _id: "$products",
      sold: { $sum: 1 }
    }
  }
])