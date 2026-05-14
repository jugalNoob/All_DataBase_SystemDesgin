📅 Week 2 → Intermediate SQL (Real Power Begins)

Focus: Writing real-world queries

✅ Topics

Joins:

INNER JOIN, LEFT JOIN, RIGHT JOIN

Subqueries

Index basics

Constraints:

PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL

Pagination:

LIMIT, OFFSET

Case statements

💻 Practice

Join users + orders

Example:

SELECT u.name, o.amount
FROM users u
JOIN orders o ON u.id = o.user_id;

🎯 Goal

👉 Solve LeetCode SQL problems (medium level)