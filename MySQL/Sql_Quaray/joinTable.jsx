import { pool } from '../connect/pg.js';

export async function createTables() {
  try {

    // Users Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        age INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Orders Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        product_name VARCHAR(100) NOT NULL,
        price INTEGER,
        user_id INTEGER REFERENCES users(id),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('✅ Tables created successfully');

  } catch (err) {
    console.error('❌ Error creating tables:', err.message);
  }
}


SELECT users.name, orders.product_name
FROM users
JOIN orders
ON users.id = orders.user_id;



Interview Understanding

This structure teaches:

One-to-Many relationship
Foreign Keys
JOIN
Normalization
Relational database design

Very important for backend interviews.




import { pool } from '../connect/pg.js';

export async function createTables() {
  try {

    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE,
        age INTEGER
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        product_name VARCHAR(100),
        price INTEGER,
        user_id INTEGER REFERENCES users(id)
      );
    `);

    console.log('✅ Tables created');

  } catch (err) {
    console.log(err.message);
  }
}

