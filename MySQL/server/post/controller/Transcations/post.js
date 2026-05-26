// insertUser.js
// const pool = require('./db');


import { pool } from '../connect/pg.js';

export const Postuser = async (name, email, age) => {

  const client = await pool.connect();

  try {

    // 1️⃣ Start Transaction
    await client.query('BEGIN');

    // 2️⃣ Main Query
    const res = await client.query(
      `INSERT INTO users (name, email, age)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name, email, age]
    );

    // 3️⃣ Save Permanently
    await client.query('COMMIT');

    console.log('User added:', res.rows[0]);

    return res.rows[0];

  } catch (err) {

    // 4️⃣ Undo Everything
    await client.query('ROLLBACK');

    console.error('Transaction Error:', err.message);

    throw err;

  } finally {

    // 5️⃣ Release Connection
    client.release();
  }
};