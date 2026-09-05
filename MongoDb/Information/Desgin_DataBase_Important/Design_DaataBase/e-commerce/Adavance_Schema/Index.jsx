db.users.createIndex({ email: 1 }, { unique: true })

db.products.createIndex({ category: 1 })

db.products.createIndex({ brand: 1 })

db.products.createIndex({ price: 1 })

db.products.createIndex({ title: "text" })

db.orders.createIndex({ userId: 1, createdAt: -1 })

db.reviews.createIndex({ productId: 1 })

db.cart.createIndex({ userId: 1 }, { unique: true })

db.inventory.createIndex({ productId: 1 })

db.payments.createIndex({ orderId: 1 })

db.categories.createIndex({ slug: 1 }, { unique: true })