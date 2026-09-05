1️⃣ Basic INSERT Syntax

INSERT INTO table_name (column1, column2, ...)

VALUES (value1, value2, ...);


Explanation:

INSERT INTO table_name → specifies the table
(column1, column2, …) → optional, columns you want to insert
VALUES → the values to insert
2️⃣ Simple Example

Table users:
| id | name  | age |
| -- | ----- | --- |
| 1  | Jugal | 30  |


Insert a new user:

INSERT INTO users (id, name, age)


VALUES (2, 'Anku', 25);


Result:

| id | name  | age |
| -- | ----- | --- |
| 1  | Jugal | 30  |
| 2  | Anku  | 25  |


3️⃣ Insert Without Specifying Columns

If you insert values for all columns in order:

INSERT INTO users
VALUES (3, 'Rahul', 28);

Columns must be in the table’s order.
4️⃣ Insert Multiple Rows
INSERT INTO users (id, name, age)
VALUES 
    (4, 'Amit', 35),
    (5, 'Sneha', 22),
    (6, 'Rohan', 29);

Inserts multiple rows at once, faster than multiple single inserts.
5️⃣ Insert Using SELECT (Copy/Derived Data)

You can insert rows from another table:

INSERT INTO archive_users (id, name, age)


SELECT id, name, age
FROM users
WHERE age > 30;

Copies users older than 30 into another table.
Useful for archiving or duplicating data.



6️⃣ PostgreSQL Specific: RETURNING Clause

RETURNING lets you get the inserted row(s) immediately:

INSERT INTO users (name, age)

VALUES ('Neha', 27)

RETURNING id, name, age;


Returns the inserted values, including SERIAL auto-generated IDs.

7️⃣ Insert with Default Values


If a column has a default, you can skip it:


CREATE TABLE products (

    id SERIAL PRIMARY KEY,

    name VARCHAR(50),

    price DECIMAL DEFAULT 0

);

INSERT INTO products (name) VALUES ('Laptop');  
-- price will automatically be 0

8️⃣ Insert with Conflict Handling (PostgreSQL)

Avoid errors when inserting duplicate keys:

-- Insert, but do nothing if id already exists

INSERT INTO users (id, name, age)

VALUES (1, 'Jugal', 31)

ON CONFLICT (id) DO NOTHING;


-- Or update existing row

INSERT INTO users (id, name, age)

VALUES (1, 'Jugal Sharma', 32)

ON CONFLICT (id) DO UPDATE

SET name = EXCLUDED.name,

    age = EXCLUDED.age;

    
ON CONFLICT is PostgreSQL-specific and very useful for UPSERT operations.
✅ Summary


| Feature             | Usage                                       |
| ------------------- | ------------------------------------------- |
| Basic insert        | `INSERT INTO table (columns) VALUES (...);` |
| Multiple rows       | `VALUES (...), (...), (...);`               |
| Insert from SELECT  | `INSERT INTO table SELECT ... FROM ...;`    |
| Default values      | Skip columns with default values            |
| RETURNING           | Get inserted rows: `RETURNING *`            |
| Upsert (PostgreSQL) | `ON CONFLICT (id) DO UPDATE ...`            |



