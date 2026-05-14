Great — this is exactly how SQL gets tested in interviews 🔥
I’ll give you 20 real filtering questions (from basic → advanced) with examples.

🧠 Assume Table: users
id | name | email | age | city | salary

🔥 Basic Level
1. Get all users
SELECT * FROM users;

2. Get users with age > 25
SELECT * FROM users
WHERE age > 25;

3. Get users from Delhi

SELECT * FROM users

WHERE city = 'Delhi';

4. Get users NOT from Delhi

SELECT * FROM users
WHERE city != 'Delhi';

5. Get users age between 20 and 30

SELECT * FROM users
WHERE age BETWEEN 20 AND 30;

🔥 Intermediate Level

6. Users with age > 20 AND city = Mumbai

SELECT * FROM users

WHERE age > 20 AND city = 'Mumbai';

7. Users with age < 18 OR age > 60

SELECT * FROM users
WHERE age < 18 OR age > 60;

8. Users whose name starts with "A"

SELECT * FROM users
WHERE name LIKE 'A%';

9. Users whose email contains "gmail"


SELECT * FROM users
WHERE email ILIKE '%gmail%';

10. Users with age IN (20, 25, 30)

SELECT * FROM users

WHERE age IN (20, 25, 30);

🔥 Advanced Level


11. Users NOT IN certain cities

SELECT * FROM users
WHERE city NOT IN ('Delhi', 'Mumbai');

12. Users with salary > 50k and age < 30
SELECT * FROM users
WHERE salary > 50000 AND age < 30;

13. Users with name Jugal or Aman

SELECT * FROM users

WHERE name IN ('Jugal', 'Aman');

14. Users whose name ends with "al"

SELECT * FROM users
WHERE name LIKE '%al';

15. Users whose age is NOT 25
SELECT * FROM users
WHERE age != 25;

🔥 Pro / FAANG Level


16. Users age 20–30 AND gmail users
SELECT * FROM users
WHERE age BETWEEN 20 AND 30
  AND email LIKE '%@gmail.com';

17. Users from Delhi OR salary > 1L
SELECT * FROM users
WHERE city = 'Delhi'
   OR salary > 100000;

18. Users with NULL city
SELECT * FROM users
WHERE city IS NULL;

19. Users with NOT NULL email
SELECT * FROM users
WHERE email IS NOT NULL;

20. Complex filter (real interview 🔥)
SELECT * FROM users
WHERE (age > 25 AND city = 'Delhi')
   OR (salary > 80000 AND email LIKE '%gmail%');

🧠 What Interviewers Check

Can you use WHERE correctly
Do you understand AND / OR
Can you handle IN, BETWEEN, LIKE
Can you write clean logic with brackets
🚀 Final Tip

👉 Always remember:

AND = all conditions
OR = any condition
Use () to avoid mistakes