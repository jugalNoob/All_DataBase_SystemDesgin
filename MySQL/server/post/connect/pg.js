

import { Pool } from 'pg';


export const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'mydb',
  password: 'jugal786',
  port: 5432,
  // optional for debugging
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});


pool.connect()
  .then(() => console.log('Connected to PostgreSQL'))
  .catch(err => console.error('Connection error:', err));





// 1️⃣ Install pg
// npm init -y
// npm install pg