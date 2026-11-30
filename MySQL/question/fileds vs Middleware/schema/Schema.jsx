2. Common SQL schema commands
These examples use PostgreSQL.
Command	Purpose
CREATE SCHEMA	Create a schema
ALTER SCHEMA	Rename a schema or change its owner
DROP SCHEMA	Delete a schema
CREATE TABLE	Create a table inside a schema
ALTER TABLE	Change table structure
DROP TABLE	Delete a table
CREATE VIEW	Create a saved query
CREATE INDEX	Speed up certain queries
CREATE SEQUENCE	Generate sequence numbers
CREATE FUNCTION	Create a reusable database function
3. Create a schema and tables
-- 1. Create a database
CREATE DATABASE school;

-- Connect to school using your SQL client.

-- 2. Create a schema


CREATE SCHEMA education;

-- 3. Create a table inside the schema


CREATE TABLE education.users (

    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    age INT CHECK (age >= 0),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);


-- 4. Create another table

CREATE TABLE education.courses (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    user_id BIGINT REFERENCES education.users(id)
);


Notice education.users: education is 
the schema, and users is the table.


4. What does a schema file look like in a Node.js project?
You can create a file named schema.sql:

schema.sql

Contains your database structure


CREATE TABLE IF NOT EXISTS users (

    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);


CREATE INDEX IF NOT EXISTS idx_users_name
ON users(name);



You can execute this file using PostgreSQL's command-line tool:
psql -U postgres -d school -f schema.sql


This runs the SQL statements in the file against the school database.
5. Important: PostgreSQL vs MySQL
Schema behavior differs between these databases:
- PostgreSQL: A database contains schemas, and each schema contains objects such as tables. public is the default schema in a typical setup.
- MySQL: The terms schema and database are generally synonyms.
For example, CREATE SCHEMA education; creates a schema in PostgreSQL, but in MySQL it creates a database.