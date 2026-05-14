Here is a complete scalable E-commerce database design used in backend systems built with Node.js and databases like MongoDB.

This design is commonly expected in system design interviews.

1️⃣ Main Collections in E-commerce

A scalable e-commerce system usually has 5 main collections:

Users
Products
Cart
Orders
Payments

2️⃣ Database Relationship Diagram
                +----------------+
                |     Users      |
                +----------------+
                | _id            |
                | name           |
                | email          |
                | password       |
                | age            |
                +----------------+
                        |
                        |
                        v
                +----------------+
                |      Cart      |
                +----------------+
                | userId         |
                | productId      |
                | quantity       |
                +----------------+
                        |
                        |
                        v
                +----------------+
                |    Products    |
                +----------------+
                | _id            |
                | name           |
                | price          |
                | category       |
                | stock          |
                +----------------+
                        |
                        |
                        v
                +----------------+
                |     Orders     |
                +----------------+
                | userId         |
                | productId      |
                | quantity       |
                | totalPrice     |
                | status         |
                +----------------+
                        |
                        |
                        v
                +----------------+
                |    Payments    |
                +----------------+
                | orderId        |
                | paymentMethod  |
                | paymentStatus  |
                +----------------+

3️⃣ Users Collection

Example document:

{
  "_id":"u101",
  "name":"Jugal",
  "email":"jugal@gmail.com",
  "password":"hashedPassword",
  "age":25
}


Indexes

email (unique)

4️⃣ Products Collection
{
 "_id":"p101",
 "name":"iPhone 15",
 "price":1200,
 "category":"mobile",
 "stock":100,
 "createdAt":"2026-03-12"
}


Indexes

name (text index)
category


Used for search APIs.

5️⃣ Cart Collection

Stores user cart before checkout.

{
 "userId":"u101",
 "productId":"p101",
 "quantity":2
}

6️⃣ Orders Collection
{
 "_id":"o101",
 "userId":"u101",
 "products":[
   {
     "productId":"p101",
     "quantity":2,
     "price":1200
   }
 ],
 "totalPrice":2400,
 "status":"processing"
}


Statuses

pending
processing
shipped
delivered

7️⃣ Payments Collection
{
 "orderId":"o101",
 "paymentMethod":"card",
 "paymentStatus":"success",
 "amount":2400
}

8️⃣ Index Strategy (Very Important)

Indexes improve performance in MongoDB.

Users → email
Products → name text index
Orders → userId
Cart → userId
Payments → orderId

9️⃣ Scalable Architecture

Large systems add caching using Redis.

Client
   │
   ▼
Load Balancer
   │
   ▼
Node.js API
   │
   ▼
Redis Cache
   │
   ▼
MongoDB Cluster


Cache examples

product pages
search results
popular items

🔟 Full E-commerce System Design
               Client
                  |
                  v
           +-------------+
           |  Load Balancer |
           +-------------+
                  |
        -------------------------
        |           |           |
        v           v           v
    Node API    Node API    Node API
        |           |           |
        ------------|-----------
                    |
                    v
              Redis Cache
                    |
                    v
              MongoDB Cluster
          (Users / Products / Orders)

1️⃣1️⃣ Interview Answer

If interviewer asks:

How do you design an e-commerce database?

Answer:

I create separate collections for users, products, cart, orders, and payments.
Products are indexed for fast search.
Orders store purchased items.
Redis is used for caching frequently accessed data.
The API layer scales horizontally with multiple Node.js servers.
