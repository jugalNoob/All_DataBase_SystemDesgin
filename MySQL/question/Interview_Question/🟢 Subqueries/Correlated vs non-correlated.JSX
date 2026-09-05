1. Non-correlated — can use one table

Your example uses the same users table:

SELECT *
FROM users
WHERE age > (
    SELECT AVG(age)
    FROM users
);

The inner query:

SELECT AVG(age)
FROM users

doesn't depend on the outer query.

So:

Outer Query
    │
    │
    ▼
Subquery
    │
    ▼
AVG(age) = 28

The subquery can run independently.

✅ Non-correlated

2. Correlated — can ALSO use one table

You can have a correlated subquery using only one table.

For example:

SELECT *
FROM users u
WHERE age > (
    SELECT AVG(u2.age)
    FROM users u2
    WHERE u2.department = u.department
);

Notice:

u2.department = u.department

u comes from the outer query.

Therefore the inner query depends on the outer query.

Outer query
    │
    │ current user's department
    ▼
Subquery
    │
    │ calculate average for that department
    ▼
Compare age

✅ Correlated

Even though we used only one table: users.

3. Multiple tables ≠ automatically correlated

For example:

SELECT *
FROM users u
WHERE department_id IN (
    SELECT id
    FROM departments
);

This uses two tables:

users
departments

But the subquery doesn't depend on u.

So this is:

✅ Non-correlated

4. Correlated can use multiple tables too

Example:

SELECT *
FROM users u
WHERE salary > (
    SELECT AVG(salary)
    FROM employees e
    JOIN departments d
      ON e.department_id = d.id
    WHERE e.department_id = u.department_id
);

Here:

e.department_id = u.department_id

u.department_id comes from the outer query.

Therefore:

✅ Correlated

The easiest rule 🧠

Don't ask:

"How many tables are being used?"

Ask:

"Does the subquery use something from the outer query?"

Non-correlated
SELECT *
FROM users
WHERE age > (
    SELECT AVG(age)
    FROM users
);

No reference to outer query.

Outer → Subquery
         ↑
    independent
Correlated
SELECT *
FROM users u
WHERE age > (
    SELECT AVG(u2.age)
    FROM users u2
    WHERE u2.department = u.department
);

Subquery references:

u.department

from the outer query.

Outer ─────→ Subquery
  ↑              │
  └──────────────┘
     dependency
One-line memory trick

Non-correlated = subquery can work by itself.

Correlated = subquery needs the current row/value from the outer query.

So single table ≠ non-correlated and multiple tables ≠ correlated. The deciding factor is dependency.