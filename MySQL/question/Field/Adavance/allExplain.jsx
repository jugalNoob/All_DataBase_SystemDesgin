🧠 1. String Types (like MongoDB string)
name VARCHAR(100)
description TEXT

Type

| Type       | Meaning                    |
| ---------- | -------------------------- |
| VARCHAR(n) | Limited length string      |
| TEXT       | Unlimited string           |
| CHAR(n)    | Fixed length (rarely used) |



🧠 2. Number Types


age INTEGER
price DECIMAL(10,2)

Type

| Type     | Meaning              |
| -------- | -------------------- |
| SMALLINT | small number         |
| INTEGER  | normal number        |
| BIGINT   | large number         |
| DECIMAL  | exact (money, price) |
| FLOAT    | approximate          |


🧠 3. Boolean]]


is_active BOOLEAN


👉 Values:

TRUE
FALSE
🧠 4. Date & Time
created_at TIMESTAMP
birth_date DATE

Type


| Type      | Meaning     |
| --------- | ----------- |
| DATE      | only date   |
| TIME      | only time   |
| TIMESTAMP | date + time |




🧠 5. UUID (like MongoDB _id alternative)
id UUID DEFAULT gen_random_uuid()


👉 Unique identifier (like _id)

🧠 6. JSON / Object (VERY IMPORTANT 🔥)
data JSONB


👉 Works like MongoDB object

Example:

{
  "city": "Delhi",
  "pincode": 110001
}

🧠 7. ARRAY (like MongoDB array)
tags TEXT[]


Example:

['node', 'sql', 'backend']

🧠 8. ENUM (fixed values 🔥)
CREATE TYPE user_status AS ENUM ('active', 'inactive');

status user_status


👉 Only allowed values:

active
inactive
🧠 9. SERIAL (Auto increment ID)
id SERIAL PRIMARY KEY


👉 Auto-increase (1, 2, 3...)

🧠 10. Foreign Key (Relation)
user_id INTEGER REFERENCES users(id)


👉 Link tables (like MongoDB reference)

🔥 Full Example Schema
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email TEXT UNIQUE,
  age INTEGER,
  is_active BOOLEAN DEFAULT TRUE,
  salary DECIMAL(10,2),
  tags TEXT[],
  data JSONB,
  status user_status,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);