Alright — let’s build a REAL working Node.js + Apache Cassandra project (POST + GET + DB connect) like you’d show in an interview or project 🔥

🚀 1. Project Structure (Clean)
cassandra-app/
│
├── db/
│   └── cassandra.js
│
├── services/
│   └── user.service.js
│
├── routes/
│   └── user.routes.js
│
├── app.js
└── package.json

📦 2. Install Dependencies
npm init -y
npm install express cassandra-driver

🧠 3. Cassandra Setup (Run in CQL shell)
CREATE KEYSPACE myapp
WITH replication = {
  'class': 'SimpleStrategy',
  'replication_factor': 1
};

USE myapp;

CREATE TABLE users_by_email (
  email TEXT PRIMARY KEY,
  name TEXT,
  age INT
);

🔌 4. DB Connection
// db/cassandra.js
const cassandra = require('cassandra-driver');

const client = new cassandra.Client({
  contactPoints: ['127.0.0.1'], // your Cassandra node
  localDataCenter: 'datacenter1',
  keyspace: 'myapp'
});

async function connectDB() {
  try {
    await client.connect();
    console.log('✅ Cassandra Connected');
  } catch (err) {
    console.error('❌ Connection Error:', err);
  }
}

module.exports = { client, connectDB };

✍️ 5. Service Layer (DB Queries)
// services/user.service.js
const { client } = require('../db/cassandra');

// CREATE USER (POST)
async function createUser(email, name, age) {
  const query = `
    INSERT INTO users_by_email (email, name, age)
    VALUES (?, ?, ?)
  `;

  await client.execute(query, [email, name, age], {
    prepare: true
  });

  return { email, name, age };
}

// GET USER (GET)
async function getUser(email) {
  const query = `
    SELECT * FROM users_by_email WHERE email = ?
  `;

  const result = await client.execute(query, [email], {
    prepare: true
  });

  return result.rows[0];
}

module.exports = { createUser, getUser };

🌐 6. Routes
// routes/user.routes.js
const express = require('express');
const router = express.Router();
const { createUser, getUser } = require('../services/user.service');

// POST /user
router.post('/', async (req, res) => {
  const { email, name, age } = req.body;

  try {
    const user = await createUser(email, name, age);
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /user/:email
router.get('/:email', async (req, res) => {
  try {
    const user = await getUser(req.params.email);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

🚀 7. Main App
// app.js
const express = require('express');
const { connectDB } = require('./db/cassandra');
const userRoutes = require('./routes/user.routes');

const app = express();
app.use(express.json());

// Connect Cassandra
connectDB();

// Routes
app.use('/user', userRoutes);

// Start server
app.listen(3000, () => {
  console.log('🚀 Server running on port 3000');
});

🧪 8. Test API
✅ Create User
POST http://localhost:3000/user


Body:

{
  "email": "jugal@gmail.com",
  "name": "Jugal",
  "age": 25
}

✅ Get User
GET http://localhost:3000/user/jugal@gmail.com

⚡ 9. Add Production-Level Improvements (IMPORTANT)
✅ 1. Use UUID instead of email
CREATE TABLE users_by_id (
  user_id UUID PRIMARY KEY,
  name TEXT,
  age INT
);

✅ 2. Use Consistency Level
await client.execute(query, params, {
  prepare: true,
  consistency: cassandra.types.consistencies.quorum
});

✅ 3. Add Retry Logic (important in distributed DB)
🔥 10. Real System Upgrade (Your Level)
Add:
Redis → caching
Apache Kafka → async writes
Final Architecture
POST /user
   |
   v
Kafka → Consumer → Cassandra

GET /user
   |
   v
Redis → Cassandra

💥 Final Takeaway
Cassandra is NOT like MongoDB
You must:
Design tables based on queries
Always query via primary key
Avoid joins