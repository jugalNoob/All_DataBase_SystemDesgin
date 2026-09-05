Users
  │
  ├── Cart
  ├── Orders
  ├── Reviews
  └── Wishlist

Categories
      │
      ▼
Products
      │
      ├── Variants
      ├── Reviews
      └── Inventory

Orders
     │
     ├── Payments
     └── Tracking

     

Production Architecture
Client
   │
Load Balancer
   │
API Servers
   │
──────────────────────────
│ Redis (Cache)           │
│ Kafka/BullMQ (Events)   │
──────────────────────────
   │
MongoDB Replica Set
   │
Collections
├── users
├── products
├── categories
├── variants
├── carts
├── orders
├── payments
├── inventory
├── reviews
├── coupons
└── tracking