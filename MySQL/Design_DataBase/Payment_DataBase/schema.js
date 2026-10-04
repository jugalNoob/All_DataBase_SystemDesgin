CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    count INTEGER DEFAULT 0
);
id | name  | email            | password        | count
---+-------+------------------+-----------------+------
1  | Jugal | jugal@gmail.com  | hashed_password | 0