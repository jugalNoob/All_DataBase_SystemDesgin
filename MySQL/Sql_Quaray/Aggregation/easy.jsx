🧠 1. COUNT → “How many rows?”

✔ Count everything

SELECT COUNT(*) FROM orders;

👉 Total number of rows (includes NULL also)




✔ Count specific column

SELECT COUNT(amount) FROM orders;

👉 Counts only rows where amount is NOT NULL



✔ Count unique values


SELECT COUNT(DISTINCT user_id) FROM orders;

👉 “How many unique users placed orders?”





🧠 2. SUM → “Total”

SELECT SUM(amount) FROM orders;

👉 Total money from all orders





🧠 3. AVG → “Average”
SELECT AVG(amount) FROM orders;

👉 Average order value



🧠 4. MIN / MAX → “Smallest / Largest”

SELECT MIN(amount), MAX(amount) FROM orders;


👉 Lowest and highest order amount


🧠 5. GROUP BY → “Split into groups”

👉 This is VERY IMPORTANT

SELECT user_id, SUM(amount)
FROM orders
GROUP BY user_id;

👉 Meaning:
“Total amount spent by each user”

💡 Think:

GROUP BY = “Make buckets”

Then apply functions inside each bucket



🧠 6. HAVING → “Filter groups (NOT rows)”

SELECT user_id, SUM(amount)

FROM orders

GROUP BY user_id

HAVING SUM(amount) > 200;

👉 Meaning:

“Show only users who spent more than 200”

💡 Difference:

WHERE → filters rows BEFORE grouping

HAVING → filters AFTER grouping




🧠 7. WINDOW FUNCTION → “Per-row + group info”

👉 Most students get confused here

SELECT user_id,
       amount,
       SUM(amount) OVER (PARTITION BY user_id) AS total

FROM orders;

👉 Output:
Each row still exists, but you also get total per user

💡 Difference from GROUP BY:

GROUP BY → merges rows
WINDOW → keeps rows + adds extra info







🧠 8. ARRAY_AGG / STRING_AGG → “Combine values”

(PostgreSQL feature)

SELECT user_id, ARRAY_AGG(amount)
FROM orders
GROUP BY user_id;

👉 Example output:

user1 → [100, 200, 50]
user2 → [300, 150]
SELECT user_id, STRING_AGG(amount::text, ', ')
FROM orders
GROUP BY user_id;

👉 Output:

user1 → "100, 200, 50"
🚀 FINAL INTERVIEW UNDERSTANDING
🔥 Easy memory trick:
COUNT → how many
SUM → total
AVG → average
MIN/MAX → smallest/largest
🔥 Logic flow (VERY IMPORTANT)
SELECT ...
FROM ...
WHERE ...      -- filter rows
GROUP BY ...   -- make groups
HAVING ...     -- filter groups
💡 Real-world example
SELECT user_id, SUM(amount) AS total_spent
FROM orders
WHERE status = 'completed'
GROUP BY user_id
HAVING SUM(amount) > 500;

👉 Meaning:

Only completed orders
Group by user
Show users who spent > 500