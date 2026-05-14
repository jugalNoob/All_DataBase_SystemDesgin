1️⃣ Concept: Time-based Partitioning for Users

Idea:

Instead of storing all users in a single collection, partition them by signup date (daily, monthly, etc.).

Each partition is a separate collection.

This helps fast queries for recent users and avoids huge collections.

Example Use Case:

You want to query users who signed up in October 2025 quickly.

Instead of scanning millions of records in one collection, you just query users_2025_10.

2️⃣ MongoDB Model Example (Monthly Partition)
const mongoose = require('mongoose');

function createUserModelByMonth(date) {
  const yearMonth = date.toISOString().slice(0, 7).replace('-', '_'); // "2025_10"
  const collectionName = `users_${yearMonth}`;

  const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    signupDate: { type: Date, default: Date.now }
  }, { collection: collectionName });

  return mongoose.model(`User_${yearMonth}`, UserSchema);
}

module.exports = createUserModelByMonth;

3️⃣ Express Route to Add User
const express = require('express');
const router = express.Router();
const createUserModelByMonth = require('../models/userPartition');
const bcrypt = require('bcryptjs');

router.post('/users', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(422).json({ error: "All fields required" });

  const hashedPassword = await bcrypt.hash(password, 12);

  // Determine collection based on current date
  const UserModel = createUserModelByMonth(new Date());

  const newUser = new UserModel({ name, email, password: hashedPassword });
  await newUser.save();

  res.status(201).json({ message: "User created", user: newUser });
});

module.exports = router;

4️⃣ Express Route to Query Users by Month
router.get('/users/:yearMonth', async (req, res) => {
  const { yearMonth } = req.params; // e.g., "2025_10"
  const [year, month] = yearMonth.split('_');

  // Pick any date in that month
  const UserModel = createUserModelByMonth(new Date(`${year}-${month}-01`));
  const users = await UserModel.find().sort({ signupDate: -1 });

  res.status(200).json({ users });
});

✅ Benefits

Collections don’t grow too large.

Queries for specific months/days are fast.

Easy to archive old users or migrate old collections.

Compatible with sharding if needed later.