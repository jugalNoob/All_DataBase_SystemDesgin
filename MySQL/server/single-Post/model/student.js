
import {pool} from '../connect/pg.js'

export async function createTables() {
  try {
    // Users table
    await pool.query(`
    CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  age INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

    `);

    console.log('✅ Users table created or already exists');
    
    // Add more tables here if needed
    // await pool.query(`CREATE TABLE IF NOT EXISTS orders (...)`);
    
  } catch (err) {
    console.error('Error creating tables:', err.message);
  }
}

// Call this function once at server start
createTables();


