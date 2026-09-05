Why use CTE?

CTEs are especially useful when:

Query is becoming complicated
You want to break a query into steps
You want readable SQL
You need to reuse a calculated result
You want to build multiple query stages
Easy memory trick 🧠

CTE = WITH + temporary named result

WITH something AS (
    -- create result
)
SELECT *
FROM something;

And unlike a permanent table, a normal CTE exists only for that single SQL statement.





Sure. Here are CTE practice questions, starting easy
and becoming interview-level. Use the users, departments,
and orders tables we created earlier.

🟢 Level 1 — Basic CTE

Q1. Average age

Using a CTE, find the average age of all users.

Expected idea:

WITH ...
SELECT ...


 WITH avgers AS (
    SELECT age
    FROM public.users
)
SELECT AVG(age) AS average_age
FROM avgers;






Q2. Users above average age

Using a CTE, find all users whose age 
is greater than the average age.


WITH avgers AS (
    SELECT AVG(age) AS average_age
    FROM public.users
)


SELECT *
FROM public.users
WHERE age > (
    SELECT average_age
    FROM avgers
);



Q3. Average salary

Using a CTE, calculate the average salary of all users.

Q4. High-salary users

Create a CTE containing users whose salary is greater than 60000, then display them.

🟡 Level 2 — CTE + GROUP BY
Q5. Department average salary

Using a CTE, calculate the average salary for each department.

Expected output:

department_id | avg_salary
--------------+-----------
1             | ...
2             | ...
3             | ...
4             | ...
Q6. Departments with high average salary

Using a CTE, find departments whose average salary is greater than 60000.

Q7. Department user count

Using a CTE, count how many users belong to each department.

Expected:

department_id | total_users
--------------+------------
1             | 3
2             | 3
3             | 2
4             | 1
🟠 Level 3 — CTE + JOIN
Q8. Department names + average salary

Create a CTE that calculates average salary per department, then join it with departments.

Expected:

department | average_salary
------------+---------------
IT          | ...
HR          | ...
Finance     | ...
Marketing   | ...
Q9. Users above their department average

Using a CTE, calculate the average salary for each department.

Then find users whose salary is greater than their department's average.

This is a very good interview question.

Q10. Highest salary department

Using a CTE, calculate average salary for every department.

Then find the department with the highest average salary.

🔴 Level 4 — CTE + Orders
Q11. Total order amount per user

Using a CTE, calculate:

user_id | total_order
--------+------------
1       | 8000
2       | 10000
...
Q12. Users with orders > ₹10,000

Create a CTE that calculates each user's total order amount.

Then return users whose total orders are greater than 10000.

Q13. User name + total orders

Using a CTE and JOIN, produce:

name  | total_orders
------+-------------
Jugal | 8000
Rahul | 10000
...
🔥 Level 5 — Interview questions
Q14. Second-highest salary

Using a CTE, find the second-highest salary.

Q15. Highest-paid user in each department

Using a CTE, find the user with the highest salary in every department.

Expected:

department | user  | salary
-----------+-------+-------
IT         | Amit  | 90000
HR         | Mohan | 60000
Finance    | Vikas | 80000
Marketing  | Ravi  | 55000
Q16. Department above company average

Find departments whose average salary is greater than the overall company average salary.

Hint:

CTE 1 → department average
CTE 2 → company average
     ↓
compare them
Q17. Multiple CTEs

Use two CTEs:

CTE 1 → calculate department average salary
CTE 2 → calculate department user count
       ↓
JOIN
       ↓
final result

Return:

department | avg_salary | total_users
-----------+------------+------------
IT         | ...        | 3
HR         | ...        | 3
Finance    | ...        | 2
Marketing  | ...        | 1
⭐ Best 5 to practice first

If you're learning CTE for interviews, do these in order:

Q2 → Q5 → Q8 → Q9 → Q15

These will teach you:

CTE
 ↓
GROUP BY
 ↓
JOIN
 ↓
CTE + JOIN + comparison
 ↓
CTE + ranking

Try Q1–Q5 yourself first. If you send me your SQL answers, I'll check each query and explain exactly where you're right or wrong.