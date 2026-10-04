CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    age INT,
    salary NUMERIC(10,2),
    active BOOLEAN,
    status VARCHAR(20),
    skills TEXT[],
    created_at TIMESTAMP
);



CREATE TABLE users (
    id UUID PRIMARY KEY,
    name VARCHAR(20) UNIQUE NOT NULL,
    age INTEGER,
    jugal TEXT[],
    array_object JSONB,
    jsons JSON,
    status BOOLEAN,
    password NUMERIC(10, 2)
);


| id | name  | age | salary   | active | status | skills                | created_at          |
| -- | ----- | --- | -------- | ------ | ------ | --------------------- | ------------------- |
| 1  | Jugal | 23  | 50000.50 | TRUE   | Active | {Node.js,Redis,Kafka} | 2026-07-01 10:30:00 |
