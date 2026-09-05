// model/users.js

import { pool } from "../connect/pg.js";

export async function advaanceTables() {
  try {
    // Enable UUID support
    await pool.query(`
      CREATE EXTENSION IF NOT EXISTS "pgcrypto";
    `);

    // Users Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

        -- Basic Fields
        name VARCHAR(100),
        age INT,
        country VARCHAR(100),
        price DECIMAL(10,2),

        -- Array
        hobbies TEXT[],

        -- Array of Objects (JSON)
        addresses JSONB,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Messages Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

        from_user_id UUID NOT NULL,
        to_user_id UUID NOT NULL,

        message TEXT NOT NULL,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

        CONSTRAINT fk_from_user
          FOREIGN KEY (from_user_id)
          REFERENCES users(id)
          ON DELETE CASCADE,

        CONSTRAINT fk_to_user
          FOREIGN KEY (to_user_id)
          REFERENCES users(id)
          ON DELETE CASCADE
      );
    `);

    console.log("✅ Tables created successfully");
  } catch (err) {
    console.error(err.message);
  }
}