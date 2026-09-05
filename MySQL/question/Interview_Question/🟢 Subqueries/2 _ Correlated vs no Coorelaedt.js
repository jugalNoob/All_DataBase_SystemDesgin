Sure. Let's understand subquery, non-correlated subquery, and correlated subquery using your exact SQL example.

1. What is a subquery?

A subquery is a SQL query written inside another SQL query.

Think:

Main query
   ↓
  Query inside it = subquery

Example:

SELECT *
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM public.users
);

There are two queries here.

Outer query
SELECT *
FROM public.users
WHERE age > (...);
Inner query / subquery
SELECT AVG(age)
FROM public.users;

The inner query calculates the average age.

Then the outer query uses that result.

2. What does your query mean?

Your query:

SELECT *
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM public.users
);

Suppose your table contains:

id	name	age
1	Jugal	26
2	Rahul	20
3	Amit	30
4	Karan	24
5	Raj	40

First PostgreSQL runs the subquery:

SELECT AVG(age)
FROM public.users;

Calculation:

(26 + 20 + 30 + 24 + 40) / 5
= 140 / 5
= 28

So your query effectively becomes:

SELECT *
FROM public.users
WHERE age > 28;

Result:

id	name	age
3	Amit	30
5	Raj	40

So your SQL means:

Find all users whose age is greater than the average age of all users.

3. What is a non-correlated subquery?

Your example is a non-correlated subquery.

SELECT *
FROM public.users u
WHERE age > (
    SELECT AVG(age)
    FROM public.users
);

Why?

Because the inner query:

SELECT AVG(age)
FROM public.users

does not depend on the outer query.

It can run independently.

Think:

          SUBQUERY
             ↓
       AVG(age) = 28
             ↓
        OUTER QUERY
             ↓
       age > 28

The subquery doesn't care which user the outer query is currently checking.

4. What does "correlated" mean?

Correlated means the subquery depends on the current row of the outer query.

For example:

SELECT *
FROM public.users u
WHERE age > (
    SELECT AVG(age)
    FROM public.users u2
    WHERE u2.department_id = u.department_id
);

Notice this:

u2.department_id = u.department_id

u2 belongs to the inner query.

u belongs to the outer query.

The inner query is saying:

"Calculate the average age for the same department as the current outer user."

Therefore, the inner query depends on the outer query.

That's a correlated subquery.

5. Example of correlated subquery

Suppose:

name	department	age
Jugal	IT	26
Rahul	IT	30
Amit	IT	40
Karan	HR	20
Raj	HR	24
Mohan	HR	30

Query:

SELECT *
FROM public.users u
WHERE age > (
    SELECT AVG(u2.age)
    FROM public.users u2
    WHERE u2.department = u.department
);

For Jugal:

Jugal department = IT

IT average:
(26 + 30 + 40) / 3
= 32

Jugal:

26 > 32 ❌

For Rahul:

30 > 32 ❌

For Amit:

40 > 32 ✅

Then HR users are evaluated against the HR average.

So the query means:

Find users whose age is greater than the average age of users in their own department.

6. Non-correlated vs correlated

The easiest way to remember:

	Non-correlated	Correlated
Subquery depends on outer query?	❌ No	✅ Yes
Can run independently?	✅ Yes	❌ No
Usually calculated	Once	For outer rows
Example	AVG(age) of everyone	AVG(age) per user's department
Non-correlated
SELECT *
FROM users u
WHERE age > (
    SELECT AVG(age)
    FROM users
);

Think:

Average of EVERYONE
       ↓
     28
       ↓
age > 28
Correlated
SELECT *
FROM users u
WHERE age > (
    SELECT AVG(u2.age)
    FROM users u2
    WHERE u2.department = u.department
);

Think:

Current user
     ↓
What department?
     ↓
Calculate that department's average
     ↓
Compare current user's age
7. Why do we use aliases u and u2?

Because we're using the same table twice.

FROM public.users u

means:

users = u

And:

FROM public.users u2

means:

users = u2

So:

u.age

means age from the outer query.

And:

u2.age

means age from the inner query.

This is extremely important for correlated subqueries.

8. Another simple correlated example

Find users whose salary is greater than the average salary in their department:

SELECT *
FROM users u
WHERE salary > (
    SELECT AVG(u2.salary)
    FROM users u2
    WHERE u2.department = u.department
);

The important relationship is:

u2.department = u.department

That's what correlates the inner query with the outer query.

9. One important point about performance

A correlated subquery can potentially be more expensive because the inner query is logically evaluated with reference to each outer row.

For example:

SELECT *
FROM users u
WHERE salary > (
    SELECT AVG(u2.salary)
    FROM users u2
    WHERE u2.department = u.department
);

If there are many users, the database has more work to do.

Sometimes you can solve the same problem using a JOIN, GROUP BY, or window function.

For example, a window-function solution:

SELECT *
FROM (
    SELECT *,
           AVG(age) OVER (PARTITION BY department) AS dept_avg
    FROM users
) x
WHERE age > dept_avg;
The key thing to remember

Your query:

SELECT *
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM public.users
);

is:

Subquery:
A query inside another query.

Non-correlated:
The inner query doesn't need anything from the outer query.

Correlated:
The inner query uses a value from the outer query.

Memory trick 🧠
NON-CORRELATED

Outer query ← Subquery
              ↑
         independent


CORRELATED

Outer query → Subquery
     ↑            │
     └────────────┘
       depends on

So, your AVG(age) example is a non-correlated subquery.