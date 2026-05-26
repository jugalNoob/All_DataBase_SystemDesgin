import { pool } from '../connect/pg.js';

export async function createTables() {

  try {

    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (

        id SERIAL PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    age INTEGER,

    product_name VARCHAR(100),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

      );
    `);

    console.log('✅ Users table created or already exists');

  } catch (err) {

    console.error('❌ Error creating tables:', err.message);

  }
}

     // email VARCHAR(100) UNIQUE NOT NULL,