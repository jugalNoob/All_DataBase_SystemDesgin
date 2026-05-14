Absolutely! Let’s go deep into SQL aggregation and cover everything from basic usage to advanced techniques like grouping, filtering, and window functions. I’ll explain step by step with examples.

1️⃣ What are Aggregation Functions?

Aggregation functions summarize multiple rows into a single value. They are used in reporting, analytics, and data summarization.

Common Aggregation Functions:

| Function        | Description                          |
| --------------- | ------------------------------------ |
| `COUNT(*)`      | Counts rows (including NULLs if `*`) |
| `COUNT(column)` | Counts rows where column is NOT NULL |
| `SUM(column)`   | Adds up numeric values               |
| `AVG(column)`   | Calculates average of numeric values |
| `MIN(column)`   | Finds minimum value                  |
| `MAX(column)`   | Finds maximum value                  |



2️⃣ Basic Examples

Table orders:


| id | user_id | amount |
| -- | ------- | ------ |
| 1  | 1       | 100    |
| 2  | 1       | 200    |
| 3  | 2       | 150    |
| 4  | 3       | NULL   |



COUNT()

SELECT COUNT(*) AS total_orders FROM orders;

-- Output: 4

SELECT COUNT(amount) AS total_amount_orders FROM orders;

-- Output: 3 (NULLs are ignored)

SUM()

SELECT SUM(amount) AS total_amount FROM orders;

-- Output: 450

AVG()
SELECT AVG(amount) AS average_amount FROM orders;
-- Output: 150


Ignores NULLs by default

MIN() / MAX()
SELECT MIN(amount) AS min_amount,
       MAX(amount) AS max_amount
FROM orders;
-- Output: 100, 200

3️⃣ Grouping Data (GROUP BY)

Use GROUP BY to aggregate per group.

Example: Total orders per user:

SELECT user_id, COUNT(*) AS order_count,
       SUM(amount) AS total_amount,
       AVG(amount) AS avg_amount
FROM orders
GROUP BY user_id;


Output:
| user_id | order_count | total_amount | avg_amount |
| ------- | ----------- | ------------ | ---------- |
| 1       | 2           | 300          | 150        |
| 2       | 1           | 150          | 150        |
| 3       | 1           | NULL         | NULL       |

4️⃣ Filtering Groups (HAVING)

Use HAVING to filter aggregated results, unlike WHERE which filters raw rows.

-- Users with total order amount > 200
SELECT user_id, SUM(amount) AS total_amount
FROM orders
GROUP BY user_id
HAVING SUM(amount) > 200;


Output only includes users where total orders > 200

5️⃣ Counting Distinct Values
SELECT COUNT(DISTINCT user_id) AS unique_users FROM orders;
-- Output: 3

Counts unique values instead of all rows


6️⃣ Combining Aggregates

SELECT user_id,

       COUNT(*) AS total_orders,
       SUM(amount) AS total_amount,
       AVG(amount) AS avg_amount,
       MIN(amount) AS min_order,
       MAX(amount) AS max_order

FROM orders

GROUP BY user_id;


Gives a full summary per user

7️⃣ Advanced: Window Functions (Per Row Aggregates)

Instead of reducing to one row per group, you can keep row-level data but also calculate aggregates:

SELECT id, user_id, amount,

       SUM(amount) OVER (PARTITION BY user_id) AS total_per_user,

       AVG(amount) OVER (PARTITION BY user_id) AS avg_per_user

FROM orders;


Output:



| id | user_id | amount | total_per_user | avg_per_user |
| -- | ------- | ------ | -------------- | ------------ |
| 1  | 1       | 100    | 300            | 150          |
| 2  | 1       | 200    | 300            | 150          |
| 3  | 2       | 150    | 150            | 150          |
| 4  | 3       | NULL   | NULL           | NULL         |



PARTITION BY = “grouping per row without collapsing rows”

8️⃣ PostgreSQL-Specific Aggregates

ARRAY_AGG → aggregate values into an array:
SELECT user_id, ARRAY_AGG(amount) AS all_orders
FROM orders
GROUP BY user_id;

STRING_AGG → concatenate strings:
SELECT user_id, STRING_AGG(id::text, ',') AS order_ids
FROM orders
GROUP BY user_id;

9️⃣ Summary Table


