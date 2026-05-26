Outer Query
│
├── Needs average age
│
└── Runs Subquery First
        │
        └── AVG(age) = 30

Then:

WHERE age > 30



2️⃣ Subqueries

Subquery = query inside another query.

Example
SELECT name
FROM users
WHERE age > (
    SELECT AVG(age)
    FROM users
);
Flow
First:
AVG(age)

Then:
outer query runs
Example

If average age = 30

Then:

SELECT name
FROM users
WHERE age > 30;
Types of Subqueries


| Type   | Meaning            |
| ------ | ------------------ |
| Scalar | returns one value  |
| Row    | returns one row    |
| Column | returns one column |
| Table  | returns full table |


Real Backend Usage
Find expensive products
SELECT *
FROM products
WHERE price > (
   SELECT AVG(price)
   FROM products
);