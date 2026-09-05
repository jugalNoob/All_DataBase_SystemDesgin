1️⃣ Normalized Part: Users, Products, Orders (Reference Scheme)

Why normalized?

Users, products, and orders change frequently.
Avoid duplicate product or user info.

Collections:

Users

{
  "_id": 1,
  "name": "Alice",
  "email": "alice@example.com"
}


Products

{
  "_id": 101,
  "name": "Laptop",
  "price": 1200
}


Orders

{
  "_id": 1001,
  "user_id": 1,      // Alice
  "order_date": "2026-03-29T08:00:00Z",
  "status": "Processing"
}


OrderItems

{
  "_id": 1,
  "order_id": 1001,  // References Orders
  "product_id": 101, // References Products
  "quantity": 2,
  "price": 1200
}


Diagram (Reference Scheme):

Users
 ├─ _id
 └─ name, email

Products
 ├─ _id
 └─ name, price

Orders
 ├─ _id
 ├─ user_id ---> Users._id
 ├─ order_date
 └─ status

OrderItems
 ├─ _id
 ├─ order_id ---> Orders._id
 ├─ product_id ---> Products._id
 ├─ quantity
 └─ price


✅ Pros: No duplicate data, easy updates
❌ Cons: Fetch full order details → multiple queries or $lookup

2️⃣ Denormalized Part: Orders with Embedded Items (Embedded Scheme)

Why denormalized?

Most reads: fetch order + items together for customer view.
Fast queries for order history.

Orders Collection (Embedded Items)

{
  "_id": 1001,
  "user_id": 1,
  "order_date": "2026-03-29T08:00:00Z",
  "status": "Processing",
  "items": [
    { "product_id": 101, "name": "Laptop", "quantity": 2, "price": 1200 },
    { "product_id": 102, "name": "Mouse", "quantity": 1, "price": 50 }
  ]
}


Diagram (Embedded Scheme):

Orders
 ├─ _id
 ├─ user_id ---> Users._id
 ├─ order_date
 ├─ status
 └─ items (embedded array)
       ├─ product_id ---> Products._id
       ├─ name
       ├─ quantity
       └─ price


✅ Pros: Fetch full order + items in one query
❌ Cons: Updates harder if product details change (price, name)

3️⃣ How it works together
Users & Products → Normalized (refs)
Orders + Items → Denormalized (embedded for fast read)

Flow Example:

Alice places an order → stored in Orders collection with embedded items
Fetch Alice’s order history → one query returns all items
Product info is stored separately → updates are easier without touching orders

💡 Key takeaway:

Normalization → dynamic & frequently changing data (users, products)
Denormalization → read-heavy data (orders + items)