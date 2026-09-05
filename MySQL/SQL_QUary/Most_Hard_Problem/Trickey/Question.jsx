Perfect. After learning OVER(), PARTITION BY, ROW_NUMBER(), RANK(), and DENSE_RANK(), these are the kinds of real-world interview problems companies ask.

🔥 1. Find the Highest Paid Employee in Each Department
Table
employees
id	name	dept	salary
1	John	IT	100000
2	Mike	IT	120000
3	Sara	HR	90000
Expected

Return the highest-paid employee from each department.

Hint
ROW_NUMBER() OVER(PARTITION BY dept ORDER BY salary DESC)
🔥 2. Find Top 3 Salaries Per Department
Example
dept	salary
IT	120000
IT	110000
IT	100000
IT	90000

Return only top 3 employees from each department.

Hint
ROW_NUMBER()
🔥 3. Find Duplicate Records
Table
id	email
1	a@gmail.com
2	a@gmail.com
3	b@gmail.com

Find duplicate emails.

Hint
COUNT(*) OVER(PARTITION BY email)
🔥 4. Find Second Highest Salary
Example
name	salary
A	100
B	200
C	300

Return employee(s) with second highest salary.

Hint

DENSE_RANK() OVER(ORDER BY salary DESC)


🔥 5. Running Sales Total
Table
date	sales
Jan 1	100
Jan 2	200
Jan 3	300

Expected:

date	sales	running_total
Jan 1	100	100
Jan 2	200	300
Jan 3	300	600
Hint

SUM(sales) OVER(ORDER BY date)

🔥 6. Month-over-Month Growth

Table
month	revenue
Jan	1000
Feb	1200
Mar	900

Find previous month's revenue and growth.

Hint
LAG(revenue)
🔥 7. Find Consecutive Login Days
Table
user_id	login_date
1	2025-01-01
1	2025-01-02
1	2025-01-03

Find users who logged in 3 consecutive days.

Hint

Use:

ROW_NUMBER()

with date arithmetic.

🔥 8. Find First Order of Every Customer
Table
customer	order_date
A	2025-01-01
A	2025-01-10
B	2025-01-05

Return only first order.

Hint
ROW_NUMBER() OVER(
 PARTITION BY customer
 ORDER BY order_date
)
🔥 9. Detect Salary Changes
Table
emp_id	salary	updated_date
1	1000	Jan
1	1200	Feb
1	1200	Mar

Find when salary changed.

Hint
LAG(salary)

Compare current vs previous salary.

🔥 10. Most Recent Record Per User
Table
user_id	status	updated_at
1	Active	Jan
1	Blocked	Feb
1	Active	Mar

Return latest status only.

Hint
ROW_NUMBER() OVER(
 PARTITION BY user_id
 ORDER BY updated_at DESC
)
🔥 11. Find Products Never Sold
Tables
products
sales

Return products with no sales.

Concepts
LEFT JOIN
NULL checking

Very common in interviews.

🔥 12. Kafka/Event Processing Style Question
Table
event_id	user_id	event_time
1	100	10:00
2	100	10:01
3	100	10:05

Find time difference between consecutive events.

Hint
LAG(event_time)

Used in:

Kafka analytics
Clickstream analysis
User activity tracking
🔥 13. Find Customers with Increasing Purchases
Example
customer	month	amount
A	Jan	100
A	Feb	200
A	Mar	300

Detect customers whose purchases increase every month.

Hint
LAG(amount)
🔥 14. Find Nth Highest Salary

Example:

Find 5th highest salary.

Hint
DENSE_RANK()
🔥 15. Top 10 Active Users Per Country
Table
user	country	logins

Return top 10 users by logins for every country.

Hint
ROW_NUMBER()
OVER(
 PARTITION BY country
 ORDER BY logins DESC
)
🎯 Most Important for Interviews

Master these first:

Top N per Group
Second Highest Salary
Running Total
ROW_NUMBER vs RANK vs DENSE_RANK
LAG / LEAD
First/Latest Record per User
Consecutive Days Problem
Duplicate Detection
Month-over-Month Growth
Event Stream Analysis

These cover a large percentage of intermediate-to-advanced SQL interview questions asked by startups and larger tech companies.