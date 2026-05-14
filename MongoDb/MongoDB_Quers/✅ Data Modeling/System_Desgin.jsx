Great—this is exactly what interviewers love 🔥
Let’s combine System Design + Database Modeling in a clean, real-world way.

🚀 Example System: E-commerce (Flipkart/Amazon)

We’ll design:

High-Level Architecture (System Design)
Database Design (MongoDB + SQL thinking)
Scalability (Redis + Kafka)
🏗️ 1. High-Level System Design (HLD)
Client (Web/Mobile)
        ↓
API Gateway (Node.js)
        ↓
-----------------------------
|  User Service             |
|  Product Service          |
|  Order Service            |
-----------------------------
        ↓
-----------------------------
| Redis Cache (FAST 🔥)     |
| MongoDB (Main DB)         |
| Kafka (Async Events)      |
-----------------------------

🔥 Flow (Real Production)
🛒 User buys product
1. Client → POST /order
2. API → Validate user & product
3. Save order in DB
4. Send event → Kafka
5. Consumer updates inventory / sends email
6. Cache updated in Redis

🧠 2. Database Modeling (MongoDB)
👤 Users Collection
{
  _id: ObjectId,
  name: "Jugal",
  email: "jugal@gmail.com",
  address: "India"
}

📦 Products Collection
{
  _id: ObjectId,
  name: "iPhone",
  price: 80000,
  stock: 10,
  category: "mobile"
}

🧾 Orders Collection
{
  _id: ObjectId,
  userId: ObjectId,
  products: [
    {
      productId: ObjectId,
      quantity: 1,
      price: 80000
    }
  ],
  totalAmount: 80000,
  status: "PLACED",
  createdAt: new Date()
}

🔗 Key Modeling Decisions
✅ Embedding (MongoDB strength)
Order contains product snapshot
Fast read (no JOIN)
✅ Referencing
userId, productId
Avoid large duplication
⚡ 3. Indexing Strategy (VERY IMPORTANT)
db.orders.createIndex({ userId: 1 })
db.products.createIndex({ category: 1 })
db.products.createIndex({ name: "text" }) // search

🚀 4. Redis (Caching Layer)
🔥 Use Cases
Product listing
Frequently viewed items
GET product:123 → Redis
MISS → MongoDB → Store in Redis

📩 5. Kafka (Event Driven System)
Topics:
order-created
payment-success
inventory-update
Flow:
Order Service → Kafka → Consumer
                         ↓
               Inventory Service
               Notification Service

⚡ 6. Scaling Strategy
🟢 Read Scaling
Redis cache
Read replicas
🔴 Write Scaling
Kafka queue (async processing)
🟡 DB Scaling
Sharding (MongoDB)
🔥 7. API Design
POST /order
GET /products?page=1&limit=10
GET /orders/:userId

🧠 Interview-Level Insights
❗ Why MongoDB here?
Flexible schema
Fast reads with embedding
❗ When to use SQL instead?
Payments (ACID required)
Transactions
❗ Biggest Mistake

❌ Over-embedding → huge documents
❌ No indexing → slow queries

🧩 Final Combined View
Client
  ↓
Node.js API
  ↓
Redis (Cache)
  ↓
MongoDB (Data)
  ↓
Kafka (Async Events)
  ↓
Consumers (Inventory, Email)
