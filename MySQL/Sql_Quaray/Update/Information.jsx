Got it! Let’s dive deep into SQL UPDATE — how it works, syntax, examples, and advanced usage. I’ll explain step by step so you can use it confidently.

1️⃣ Basic UPDATE Syntax
UPDATE table_name
SET column1 = value1,
    column2 = value2
WHERE condition;


Explanation:

UPDATE table_name → specifies which table to update
SET column1 = value1 → assigns new values
WHERE condition → determines which rows to update. If you omit WHERE, all rows get updated!
2️⃣ Simple Example

Table users:

| id | name  | age |
| -- | ----- | --- |
| 1  | Jugal | 30  |
| 2  | Anku  | 25  |
| 3  | Rahul | 28  |



Update age of Jugal:

UPDATE users
SET age = 31
WHERE name = 'Jugal';


Result:

| id | name  | age |
| -- | ----- | --- |
| 1  | Jugal | 31  |
| 2  | Anku  | 25  |
| 3  | Rahul | 28  |

3️⃣ Update Multiple Columns
UPDATE users
SET age = 32,
    name = 'Jugal Sharma'
WHERE id = 1;

You can update one or more columns at a time.
4️⃣ Update Using Conditions
-- Increase age by 1 for everyone older than 25
UPDATE users
SET age = age + 1
WHERE age > 25;


Explanation:

age = age + 1 → increment the column value dynamically
Only affects rows that satisfy WHERE age > 25
5️⃣ Update Using Another Table (JOIN)

Suppose we have tables:

users
| id | name | age |

orders
| id | user_id | amount |

Update users age based on total order amount:

UPDATE users u
SET age = age + 1
FROM (
    SELECT user_id, SUM(amount) AS total_amount
    FROM orders
    GROUP BY user_id
) o
WHERE u.id = o.user_id AND o.total_amount > 500;


Explanation:

Subquery calculates total order amount per user
Only updates users whose total_amount > 500
FROM clause allows joining tables for update
6️⃣ Update All Rows (No WHERE)
UPDATE users
SET age = age + 1;

Warning: This updates every row in the table.
Always double-check if you intended to do this.
7️⃣ Using Expressions in UPDATE
-- Concatenate first name and last name
UPDATE users
SET name = CONCAT(name, ' Sharma')
WHERE age > 25;

-- Using CASE for conditional update
UPDATE users
SET age = CASE 
            WHEN age < 30 THEN age + 1
            ELSE age
          END;

CONCAT → combines strings
CASE → conditional logic inside UPDATE
8️⃣ PostgreSQL Specific Notes
You can return the updated rows using RETURNING:
UPDATE users
SET age = age + 1
WHERE age < 30
RETURNING id, name, age;

RETURNING gives you the updated rows immediately, no need to do a separate SELECT.
✅ Summary


| Feature                 | Usage                                              |
| ----------------------- | -------------------------------------------------- |
| Basic update            | `UPDATE table SET column = value WHERE condition;` |
| Multiple columns        | `SET col1 = val1, col2 = val2`                     |
| Increment / expressions | `SET col = col + 1`                                |
| Conditional update      | `SET col = CASE WHEN ... THEN ... ELSE ... END`    |
| Update with JOIN        | `UPDATE t1 SET ... FROM t2 WHERE t1.id = t2.id`    |
| Return updated rows     | `RETURNING *`                                      |



