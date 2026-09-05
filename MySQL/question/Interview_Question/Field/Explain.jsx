1. PRIMARY KEY

A PRIMARY KEY uniquely identifies each row.

Cannot contain NULL
Cannot contain duplicate values
Only one primary key per table
CREATE TABLE users (
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

✅ Valid

id	name
1	Jugal
2	Amit

❌ Invalid (duplicate)

id	name
1	Jugal
1	Amit
2. UNIQUE

A UNIQUE constraint prevents duplicate values.

Multiple UNIQUE constraints are allowed.
NULL handling depends on the database.
CREATE TABLE users (
    email VARCHAR(100) UNIQUE
);

✅ Valid

email
a@gmail.com
b@gmail.com

❌ Invalid

email
a@gmail.com
a@gmail.com
3. NOT NULL

A NOT NULL column must always have a value.

CREATE TABLE users (
    name VARCHAR(50) NOT NULL
);

✅ Valid

name
Jugal

❌ Invalid

name
NULL
4. DEFAULT

A DEFAULT value is used if no value is provided.

CREATE TABLE users (
    status VARCHAR(20) DEFAULT 'Active'
);
INSERT INTO users DEFAULT VALUES;

Stored

status
Active
5. CHECK

A CHECK constraint allows only values that satisfy a condition.

CREATE TABLE users (
    age INT CHECK (age >= 18)
);

✅ Valid

age
22

❌ Invalid

age
15
6. FOREIGN KEY

A FOREIGN KEY links two tables.

CREATE TABLE departments (
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

CREATE TABLE employees (
    id INT PRIMARY KEY,
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES departments(id)
);

department_id must exist in the departments table.

7. AUTO_INCREMENT (MySQL) / IDENTITY (SQL Server)

Automatically generates numbers.

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50)
);

Insert

INSERT INTO users(name)
VALUES ('Jugal');

Stored

id	name
1	Jugal
8. INDEX

Speeds up searching.

CREATE INDEX idx_email
ON users(email);
9. COMPOSITE PRIMARY KEY

A primary key made from multiple columns.

CREATE TABLE student_course (
    student_id INT,
    course_id INT,
    PRIMARY KEY(student_id, course_id)
);

This ensures the same student cannot enroll in the same course twice.

10. Composite UNIQUE

Prevents duplicate combinations.

CREATE TABLE users (
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    UNIQUE(first_name, last_name)
);

Allowed

first_name	last_name
Jugal	Sharma
Amit	Sharma

Not Allowed

first_name	last_name
Jugal	Sharma
Jugal	Sharma