1. SQL data types cheat sheet

A. Text data types

Data type	Purpose	Example

CHAR(n)	Fixed-length text	CHAR(5)

VARCHAR(n)	Text with a maximum length	VARCHAR(100)

TEXT	Text of variable length	TEXT

UUID	Unique identifier	'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'

CREATE TABLE users (

    name VARCHAR(100),

    bio TEXT,

    country_code CHAR(2),

    user_id UUID
    
);


- VARCHAR(100) — a name of up to 100 characters.
- TEXT — a long description or biography.
- CHAR(2) — a fixed-length country code, such as IN.
- UUID — a unique identifier in UUID format.
B. Number data types
Data type	Purpose	Example
SMALLINT	Small whole numbers	25
INT / INTEGER	Standard whole numbers	1000
BIGINT	Large whole numbers	9000000000
NUMERIC(p,s)	Exact decimal values	NUMERIC(10,2)
REAL	Approximate decimal values	3.14
DOUBLE PRECISION	Approximate, higher-precision floating-point values	3.14159265
SERIAL	Auto-incrementing integer shorthand	SERIAL
CREATE TABLE products (
    quantity INT,
    views BIGINT,
    price NUMERIC(10,2),
    rating REAL
);


Tip: Use NUMERIC(10,2) for money-like values when exact decimal arithmetic matters.
C. Boolean data type
Data type	Values
BOOLEAN / BOOL	TRUE, FALSE, NULL
CREATE TABLE accounts (
    is_active BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE
);


NULL means unknown or missing, not the same as FALSE.
D. Date and time data types
Data type	Purpose	Example
DATE	Date only	'2026-10-19'
TIME	Time only	'10:30:00'
TIMESTAMP	Date and time without time-zone semantics	'2026-10-19 10:30:00'
TIMESTAMPTZ	Timestamp with time-zone-aware handling	'2026-10-19 10:30:00+05:30'
INTERVAL	Duration	'2 days'
CREATE TABLE events (
    event_date DATE,
    start_time TIME,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    duration INTERVAL
);


E. ENUM — predefined values
Use ENUM when a field should accept one value from a fixed list.
In PostgreSQL, create the enum type first:
CREATE TYPE user_role AS ENUM (
    'admin',
    'user',
    'moderator'
);

CREATE TABLE users (
    name VARCHAR(100),
    role user_role DEFAULT 'user'
);


Valid values include admin, user, and moderator. Other values are rejected unless the enum type is changed.
MySQL difference: MySQL supports ENUM directly inside a column definition:
CREATE TABLE users (
    role ENUM('admin', 'user', 'moderator')
);


F. Arrays — store multiple values in one column
PostgreSQL supports array columns.
CREATE TABLE users (
    name VARCHAR(100),
    skills TEXT[]
);


Insert an array:
INSERT INTO users (name, skills)
VALUES (
    'Jugal',
    ARRAY['Node.js', 'MongoDB', 'Redis']
);


Find users whose skills contain Redis:
SELECT *
FROM users
WHERE skills @> ARRAY['Redis'];


TEXT[] means an array of text values.
G. Objects and JSON
SQL databases generally use columns and rows rather than JavaScript-style objects. PostgreSQL provides JSON and JSONB types for storing JSON objects and arrays.
CREATE TABLE users (
    name VARCHAR(100),
    profile JSONB
);


Insert an object:
INSERT INTO users (name, profile)
VALUES (
    'Jugal',
    '{"city": "Jammu", "experience": 1}'::jsonb
);


Read a property:
SELECT profile->>'city' AS city
FROM users;


Result:
Jammu


Useful JSON operators:
Operator	Meaning	Example
->	Get a JSON value	profile->'city'
->>	Get a JSON value as text	profile->>'city'
@>	Check whether JSON contains a value	profile @> '{"city":"Jammu"}'
H. Binary data
Data type	Purpose
BYTEA	Binary data in PostgreSQL
CREATE TABLE files (
    file_name VARCHAR(255),
    file_data BYTEA
);


For large images and videos, backend applications commonly store files in object storage and keep their URLs or storage keys in SQL.

2. What about an array of objects?
Suppose you want to store this JavaScript object:
{
  name: "Jugal",
  skills: [
    { name: "Node.js", level: "Advanced" },
    { name: "MongoDB", level: "Intermediate" }
  ]
}


There are two common approaches in PostgreSQL.
Option 1: JSONB
Best when you need flexible, nested data.
CREATE TABLE users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100),
    skills JSONB
);


Option 2: Separate related tables
Best when skills need independent queries, constraints, and relationships.
CREATE TABLE users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE user_skills (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    skill_name VARCHAR(100),
    skill_level VARCHAR(50)
);



In the second approach, each skill is a separate row connected to a user by user_id. This is a common relational database design.
3. Complete example: a users table
Here is a practical PostgreSQL table combining several data types:
CREATE TABLE users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    age SMALLINT CHECK (age >= 0),
    salary NUMERIC(10,2),
    is_active BOOLEAN DEFAULT TRUE,
    role VARCHAR(20) DEFAULT 'user',
    skills TEXT[],
    profile JSONB,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);


This table demonstrates:
- BIGINT — identifier.
- VARCHAR — text.
- SMALLINT — age.
- NUMERIC — exact decimal values.
- BOOLEAN — true/false.
- TEXT[] — array of strings.
- JSONB — object or nested array data.
- TIMESTAMPTZ — timestamp.
4. PostgreSQL vs MySQL data types
Requirement	PostgreSQL	MySQL
Text	VARCHAR, TEXT	VARCHAR, TEXT
Integer	INTEGER, BIGINT	INT, BIGINT
Decimal	NUMERIC, DECIMAL	DECIMAL
Boolean	BOOLEAN	BOOLEAN (alias for TINYINT(1))
Enum	Custom CREATE TYPE ... AS ENUM	Column-level ENUM(...)
Array	Native array types, e.g. TEXT[]	No equivalent general-purpose native array column
JSON object	JSONB, JSON	JSON
Unique identifier	UUID	Commonly CHAR(36) or BINARY(16)
Date and time	DATE, TIMESTAMP, TIMESTAMPTZ	DATE, DATETIME, TIMESTAMP
Binary data	BYTEA	BLOB
My recommendation: For backend development, learn VARCHAR, INTEGER, BIGINT, NUMERIC, BOOLEAN, DATE, TIMESTAMPTZ, UUID, JSONB, primary keys, and foreign keys first. Then learn arrays and enums.