ENUM

Create an enum type:

CREATE TYPE order_status AS ENUM (
    'Pending',
    'Processing',
    'Completed',
    'Cancelled'
);

Use it in a table:

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    status order_status
);

Valid values:

Pending
Processing
Completed
Cancelled

Invalid:

Done

(PostgreSQL will reject it.)

ARRAY
CREATE TABLE students (
    id SERIAL,
    name VARCHAR(50),
    subjects TEXT[]
);

Insert:

INSERT INTO students(name, subjects)
VALUES
('Jugal', ARRAY['Math', 'Science', 'English']);

Result:

subjects
-------------------------
Math
Science
English
JSON / Object
CREATE TABLE employee (
    id SERIAL,
    details JSONB
);

Insert:

INSERT INTO employee(details)
VALUES (
'{
    "name":"Jugal",
    "age":23,
    "city":"Delhi"
}');

Query:

SELECT details->>'name'
FROM employee;

Output:

Jugal
Array of Objects (MongoDB style)

MongoDB:

{
  name: "Jugal",
  skills: [
    { name: "Node.js", level: "Advanced" },
    { name: "Kafka", level: "Intermediate" }
  ]
}

PostgreSQL (using JSONB):

CREATE TABLE developers (
    id SERIAL,
    profile JSONB
);

Insert:

INSERT INTO developers(profile)
VALUES (
'{
    "name":"Jugal",
    "skills":[
        {
            "name":"Node.js",
            "level":"Advanced"
        },
        {
            "name":"Kafka",
            "level":"Intermediate"
        }
    ]
}');
Primary Key (id)
id SERIAL PRIMARY KEY

Example:

id	name
1	Jugal
2	Amit
3	Priya

SERIAL automatically generates the next ID.

Foreign Key
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id)
);

This ensures every orders.user_id points to an existing user.