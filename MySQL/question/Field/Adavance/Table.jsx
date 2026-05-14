| MongoDB Type | PostgreSQL Type   |
| ------------ | ----------------- |
| string       | VARCHAR / TEXT    |
| number       | INTEGER / DECIMAL |
| boolean      | BOOLEAN           |
| object       | JSONB             |
| array        | ARRAY             |
| _id          | SERIAL / UUID     |
| enum         | ENUM              |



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
