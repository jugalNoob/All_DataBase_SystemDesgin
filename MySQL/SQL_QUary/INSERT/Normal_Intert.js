1. Normal SQL INSERT
INSERT INTO users (id, name, email, password)
VALUES (1, 'xxx', 'xxx@gmail.com', '12456');
2. Correct SQL table
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);