

// model/users.js  ← make sure this is exactly right
import { pool } from '../connect/pg.js';

export async function createTables() {
  try {
    await pool.query(`
   -- Run this to create both tables manually right now
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  age INT,
  country VARCHAR(100),
  price DECIMAL(10,2)
);

CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  from_user_id INT NOT NULL,
  to_user_id INT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_from_user
    FOREIGN KEY (from_user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_to_user
    FOREIGN KEY (to_user_id) REFERENCES users(id) ON DELETE CASCADE
);
    `);
    console.log('✅ Users table ready');
  } catch (err) {
    console.error(err.message);
  }
}
     // email VARCHAR(100) UNIQUE NOT NULL,