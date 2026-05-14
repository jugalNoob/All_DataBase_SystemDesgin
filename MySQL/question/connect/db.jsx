🔹 1. Import Pool
import { Pool } from 'pg';

Pool comes from the pg (PostgreSQL) library
It helps manage multiple DB connections efficiently
🔹 2. Create Pool
export const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'mydb',
  password: 'jugal786',
  port: 5432,


This is your database configuration:

user → DB username

host → where DB is running (localhost = your machine)

database → database name (mydb)

password → DB password

port → PostgreSQL default port (5432)


🔹 3. Pool Settings (IMPORTANT for interviews ⚡)
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,


These control performance:

✅ max: 10

Max 10 connections at a time

If 11th request comes → it waits

👉 Prevents DB overload


✅ idleTimeoutMillis: 30000

If a connection is idle for 30 sec, it closes

👉 Saves memory/resources


✅ connectionTimeoutMillis: 2000

Wait max 2 sec to get a connection

If not available → throws error

👉 Avoids hanging requests

🔹 4. Test Connection

pool.connect()
  .then(() => console.log('Connected to PostgreSQL'))
  .catch(err => console.error('Connection error:', err));

Tries to connect once

If success → logs message

If fail → prints error

🧠 Real Meaning (Important)

Without pool ❌

Every API request → new DB connection

Very slow + crashes DB under load

With pool ✅

Connections are reused

Faster + scalable

🔥 Real-world Example

Imagine:

100 users hit your API at once
Pool size = 10

👉 Only 10 connections open

👉 Other 90 requests wait in queue


👉 DB stays stable

⚠️ One Important Mistake

You used:

pool.connect()


👉 This is only for testing, not needed in production usually

Better pattern:

const result = await pool.query('SELECT * FROM users');


👉 Pool automatically handles connection open/close

🚀 Interview One-Line Answer

👉 “Connection pool is used to reuse database connections instead of creating a new connection for every request, improving performance and scalability.”