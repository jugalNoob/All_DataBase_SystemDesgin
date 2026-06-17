// import { pool } from '../../connect/pg.js';


import { pool } from  '../../connect/pg.js'

export async function createTables() {


await pool.query(`
  
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  status VARCHAR(100) NOT NULL,
  age INT,
  country VARCHAR(100),
  price DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


`);
 
}




//  await pool.query(`
//     CREATE TABLE IF NOT EXISTS messages (
//       id SERIAL PRIMARY KEY,
//       from_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
//       to_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
//       message TEXT,
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     );
//   `);
// export async function createTables() {


// CREATE TABLE users (

//     id SERIAL PRIMARY KEY,

//     name VARCHAR(100) NOT NULL,

//     email VARCHAR(255) UNIQUE NOT NULL,

//     is_online BOOLEAN DEFAULT FALSE,

//     last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

//     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );




// CREATE TABLE messages (

//     id SERIAL PRIMARY KEY,

//     from_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

//     to_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

//     message TEXT,

//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

//     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );

// }