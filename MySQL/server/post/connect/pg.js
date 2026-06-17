import { Pool } from 'pg';

export const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'mydb',
  password: 'jugal786',
  port: 5432,
  max: 10,
});

pool.on('error', (err) => {
  console.error('❌ PostgreSQL error', err);
});

console.log('Server starting...');

// 1️⃣ Install pg
// npm init -y
// npm install pg