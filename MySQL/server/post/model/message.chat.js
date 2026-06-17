
// model/message.chat.js
import { pool } from '../connect/pg.js';

export async function createmessage() {
  try {
    await pool.query(`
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
    console.log('✅ Messages table ready');
  } catch (error) {
    console.log(error);
  }
}



// INSERT INTO messages (
//   from_user_id,
//   to_user_id,
//   message
// )
// VALUES (
//   15,
//   16,
//   'hi i am xxx'
// );