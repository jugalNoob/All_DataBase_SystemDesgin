EXISTS and IN are both used in SQL when you want to check whether something exists in another query, but they work differently.

Think of them like:

IN      → "Is this value inside these values?"
EXISTS  → "Does at least one matching row exist?"
1. IN

Suppose you have:


users

| id | name  |
| -: | ----- |
|  1 | Jugal |
|  2 | Rahul |
|  3 | Aman  |
|  4 | Ravi  |

orders

id	user_id	amount

101	1	500
102	1	200
103	3	1000


You want:

Find users who have orders.

Using IN:

SELECT *
FROM users
WHERE id IN (
    SELECT user_id
    FROM orders
);

The inner query produces:

1
1
3

Then SQL effectively checks:

Is users.id IN (1, 1, 3)?

Result:

Jugal
Aman
2. EXISTS

Same requirement:

Find users who have at least one order.

SELECT *
FROM users u
WHERE EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
);

The important part is:

WHERE o.user_id = u.id

For every user, SQL asks:

Jugal (id=1)
   ↓
Does an order exist where order.user_id = 1?
   ↓
YES → return Jugal


Rahul (id=2)
   ↓
Does an order exist where order.user_id = 2?
   ↓
NO → don't return Rahul


Aman (id=3)
   ↓
Does an order exist where order.user_id = 3?
   ↓
YES → return Aman
3. The biggest difference
IN

IN compares a value against a list/set of values.

WHERE id IN (
    SELECT user_id
    FROM orders
)

Think:

id → [1, 1, 3]
     ↑
     Is my value here?
EXISTS

EXISTS checks whether the subquery returns at least one row.

WHERE EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
)

Think:

Does matching row exist?
YES → TRUE
NO  → FALSE
4. Why SELECT 1?

You will often see:

EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
)

Don't worry about the 1.

EXISTS doesn't care what you select.

These are effectively equivalent:

SELECT 1
SELECT *
SELECT o.user_id

EXISTS only cares:

Did the query return at least one row?
5. EXISTS is especially useful for correlated subqueries

This is a correlated subquery:

SELECT *
FROM users u
WHERE EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
);

The inner query refers to the outer query:

u.id

So it depends on the current user.

6. NOT EXISTS

This is extremely useful.

Find users who don't have any orders:

SELECT *
FROM users u
WHERE NOT EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
);

Meaning:

Does an order exist?
       ↓
     NO
       ↓
Return user
7. NOT IN

You can also write:

SELECT *
FROM users
WHERE id NOT IN (
    SELECT user_id
    FROM orders
);

But there is an important SQL issue with NULL.

Suppose:

orders.user_id


1
3
NULL

Then:

WHERE id NOT IN (1, 3, NULL)

can produce unexpected results because SQL uses three-valued logic (TRUE, FALSE, UNKNOWN).

That's one reason NOT EXISTS is often safer when the subquery can contain NULL.

8. Performance: which is faster?

Don't memorize:

"EXISTS is always faster."

That's not true.

Modern PostgreSQL/MySQL/etc. query optimizers can transform IN and EXISTS into similar execution plans.

For example:

WHERE id IN (
    SELECT user_id
    FROM orders
)

and:

WHERE EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
)

may have very similar performance.

Choose based on meaning and readability first, then check the execution plan when performance matters.

9. Easy interview rule

Remember this:

IN
↓
"Is this value in this list?"


EXISTS
↓
"Does at least one matching row exist?"
Example

IN:

SELECT *
FROM users
WHERE id IN (
    SELECT user_id
    FROM orders
);

EXISTS:

SELECT *
FROM users u
WHERE EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
);
One-line difference

IN compares values; EXISTS checks for the existence of matching rows.