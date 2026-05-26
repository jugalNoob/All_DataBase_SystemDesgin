



import express from 'express';
import { pool } from '../connect/pg.js';

const router = express.Router();


// Create User
router.post('/user', async (req, res) => {
  try {

    const { name, email, age } = req.body;

    const query = `
      INSERT INTO users (name, email, age)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;

    const values = [name, email, age];

    const result = await pool.query(query, values);

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});


// Create Order
router.post('/order', async (req, res) => {
  try {

    const { product_name, price, user_id } = req.body;

    const query = `
      INSERT INTO orders (product_name, price, user_id)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;

    const values = [product_name, price, user_id];

    const result = await pool.query(query, values);

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});


// JOIN API
router.get('/orders', async (req, res) => {
  try {

    const query = `
      SELECT 
        users.name,
        users.email,
        orders.product_name,
        orders.price
      FROM users
      JOIN orders
      ON users.id = orders.user_id;
    `;

    const result = await pool.query(query);

    res.json(result.rows);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

export default router;