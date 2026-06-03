⚡ BONUS (Very important interview trick)
❓ What is safer?
Option A:
WHERE age NOT IN (SELECT age FROM banned_users)
Option B:
WHERE NOT EXISTS (
  SELECT 1 FROM banned_users b
  WHERE b.age = users.age
)

👉 Answer: NOT EXISTS is safer

💡 Why?

NOT IN breaks if NULL exists in subquery.