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