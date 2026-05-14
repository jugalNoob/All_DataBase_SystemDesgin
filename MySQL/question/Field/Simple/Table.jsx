| Constraint  | Purpose         | Real-world example |
| ----------- | --------------- | ------------------ |
| PRIMARY KEY | Identify row    | user_id            |
| UNIQUE      | No duplicates   | email              |
| NOT NULL    | Required field  | name               |
| FOREIGN KEY | Relationship    | order → user       |
| DEFAULT     | Auto value      | created_at         |
| CHECK       | Validation rule | age ≥ 18           |


🧠 How Big Companies Use This
Example: Instagram / Amazon

PRIMARY KEY → user id

UNIQUE → email / username

FOREIGN KEY → posts → user

CHECK → rating 1–5

DEFAULT → created_at



CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  age INTEGER CHECK (age >= 18),
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



⚡ Pro Insight (Interview Level)

👉 Constraints are used for data integrity

Meaning:

No duplicate data
No invalid data
Proper relationships





import { pool } from '../connect/pg.js';

export async function createTables() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        age INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('✅ Users table created or already exists');

  } catch (err) {
    console.error('❌ Error creating tables:', err.message);
  }
}