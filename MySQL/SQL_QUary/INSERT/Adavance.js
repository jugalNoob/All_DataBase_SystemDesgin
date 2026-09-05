2. Correct SQL table
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

Your password should generally be VARCHAR, not INTEGER, because a password/hash is text.

3. Your CHECK example

You wrote:

password INTEGER CHECK((age) => age > 18)

That is JavaScript syntax, not SQL.

If you have an age column:

CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    age INTEGER CHECK (age > 18),
    password VARCHAR(255) NOT NULL
);

SQL:

CHECK (age > 18)

not:

(age) => age > 18
4. SQL arrays and objects

This depends on the database.

PostgreSQL

PostgreSQL supports arrays:

CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    cities TEXT[],
    password VARCHAR(255) NOT NULL
);

Insert:

INSERT INTO users
(id, name, email, cities, password)
VALUES
(1, 'xxx', 'xxx@gmail.com', ARRAY['Dubai', 'Delhi'], '12456');

So:

cities
   ↓
["Dubai", "Delhi"]
Objects / JSON

For an object or array of objects, PostgreSQL uses JSON or, more commonly, JSONB.

CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    cities TEXT[],
    details JSONB,
    password VARCHAR(255) NOT NULL
);

Insert:

INSERT INTO users
(id, name, email, cities, details, password)
VALUES
(
    1,
    'xxx',
    'xxx@gmail.com',
    ARRAY['Dubai', 'Delhi'],
    '[{"name":"xxxx"}, {"name":"yyyy"}]',
    '12456'
);

The details value is JSON:

[
  { "name": "xxxx" },
  { "name": "yyyy" }
]
Important difference
MongoDB
   ↓
Document
 ├── name
 ├── email
 ├── cities: ["Dubai", "Delhi"]
 └── users: [
       { name: "xxxx" },
       { name: "yyyy" }
    ]

PostgreSQL
   ↓
Table
 ├── name VARCHAR
 ├── email VARCHAR
 ├── cities TEXT[]
 └── users JSONB

So your idea is partially correct, but in SQL you don't write:

array ARRAY
object OBJECT

Instead, in PostgreSQL you commonly use:

cities TEXT[]
details JSONB

Also, INTER INTO should be:

INSERT INTO

and VALUE should be:

VALUES