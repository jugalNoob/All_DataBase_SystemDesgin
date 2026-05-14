🧠 4. Real Interview Use Case
👉 Top 1 highest order per user
SELECT *
FROM (
  SELECT user_id, amount,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY amount DESC) AS rn
  FROM orders
) t
WHERE rn = 1;

👉 Get highest order per user

🧠 5. Another Use Case (Leaderboard)
SELECT user_id,
       SUM(amount) AS total,
       RANK() OVER (ORDER BY SUM(amount) DESC) AS rank
FROM orders
GROUP BY user_id;

👉 Rank users by total spending

🚀 Final Simple Memory
ROW_NUMBER → always unique
RANK → same value = same rank, but gaps
DENSE_RANK → same value = same rank, no gaps
💡 When to use what?
Need top N per group → ROW_NUMBER
Need competition ranking (with gaps) → RANK
Need clean ranking (no gaps) → DENSE_RANK