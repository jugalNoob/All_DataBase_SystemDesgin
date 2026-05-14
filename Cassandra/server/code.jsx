How to use Cassandra with Node.js

Great — let’s go real-world + production style 🔥
We’ll use Apache Cassandra with Node.js exactly like you’d do in a scalable system.

🚀 1. Install Cassandra Driver

Use the official driver:

npm install cassandra-driver

🧠 2. Connect to Cassandra (Cluster Setup)
// db/cassandra.js
const cassandra = require('cassandra-driver');

const client = new cassandra.Client({
  contactPoints: ['127.0.0.1'], // Cassandra nodes
  localDataCenter: 'datacenter1',
  keyspace: 'myapp'
});

async function connectDB() {
  try {
    await client.connect();
    console.log('✅ Cassandra Connected');
  } catch (err) {
    console.error('❌ Cassandra Connection Error', err);
  }
}

module.exports = { client, connectDB };

📦 3. Create Keyspace & Table (IMPORTANT)

Run in Cassandra shell:

CREATE KEYSPACE myapp
WITH replication = {
  'class': 'SimpleStrategy',
  'replication_factor': 3
};

USE myapp;

CREATE TABLE users_by_email (
  email TEXT PRIMARY KEY,
  name TEXT,
  age INT
);


👉 Design rule: Query-based schema (no joins)

✍️ 4. Insert Data (WRITE)
// services/user.service.js
const { client } = require('../db/cassandra');

async function createUser(email, name, age) {
  const query = `
    INSERT INTO users_by_email (email, name, age)
    VALUES (?, ?, ?)
  `;

  const params = [email, name, age];

  await client.execute(query, params, { prepare: true });

  return { email, name, age };
}

module.exports = { createUser };


👉 prepare: true = faster + safe (like prepared statements)

📖 5. Read Data (READ)
async function getUser(email) {
  const query = `
    SELECT * FROM users_by_email WHERE email = ?
  `;

  const result = await client.execute(query, [email], { prepare: true });

  return result.rows[0];
}


👉 Must use PRIMARY KEY (very important in Cassandra)

🌐 6. Express API (REAL SYSTEM)
// app.js
const express = require('express');
const { connectDB } = require('./db/cassandra');
const { createUser, getUser } = require('./services/user.service');

const app = express();
app.use(express.json());

connectDB();

// CREATE USER
app.post('/user', async (req, res) => {
  const { email, name, age } = req.body;

  try {
    const user = await createUser(email, name, age);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET USER
app.get('/user/:email', async (req, res) => {
  try {
    const user = await getUser(req.params.email);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('🚀 Server running'));

⚡ 7. Add Redis Cache (PRODUCTION 🔥)

Use **Redis for fast reads

npm install redis

const redis = require('redis');
const redisClient = redis.createClient();

await redisClient.connect();

async function getUserWithCache(email) {
  // 1. Check cache
  const cached = await redisClient.get(email);
  if (cached) {
    console.log('⚡ Cache HIT');
    return JSON.parse(cached);
  }

  // 2. Fetch from Cassandra
  const user = await getUser(email);

  // 3. Store in cache
  await redisClient.set(email, JSON.stringify(user), {
    EX: 60 // TTL 60 sec
  });

  return user;
}

🔥 8. Kafka + Cassandra (YOUR ARCHITECTURE)

Perfect for your system design:

POST /order
   |
   v
Kafka Producer
   |
   v
Kafka Consumer
   |
   v
Cassandra (WRITE HEAVY)


👉 Consumer example:

async function consumeMessage(message) {
  const order = JSON.parse(message.value);

  const query = `
    INSERT INTO orders_by_user (user_id, order_id, amount)
    VALUES (?, ?, ?)
  `;

  await client.execute(query, [
    order.user_id,
    order.order_id,
    order.amount
  ], { prepare: true });
}

🧠 9. Advanced Tips (INTERVIEW LEVEL)
✅ Use Batching (carefully)
await client.batch([
  { query: 'INSERT INTO ...', params: [...] },
  { query: 'INSERT INTO ...', params: [...] }
], { prepare: true });

✅ Use Proper Partition Keys

Bad ❌

PRIMARY KEY (name)


Good ✅

PRIMARY KEY (user_id)

✅ Avoid:
Joins ❌
Aggregations ❌
Random queries ❌
🚀 Final Production Architecture
Client
  |
Node.js API
  |
Redis (cache)
  |
Kafka (async)
  |
Cassandra (storage)

💥 Final Takeaway
Use Cassandra for write-heavy + scale
Use Redis for speed
Use Node.js for API layer

👉 This combo = FAANG-level backend system

If you want next 🔥:

✅ Full project structure (like your Kafka project)
✅ Cassandra schema design for Instagram feed
✅ Performance tuning (100k req/sec system)