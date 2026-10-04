What does LEFT JOIN do?

Change:

JOIN

to:

LEFT JOIN
SELECT *
FROM payments p
LEFT JOIN public.users u
ON p.user_id = u.id;

LEFT JOIN means:

"Keep ALL rows from the table on the LEFT."

Your left table is:

payments p

So every payment stays, even if there is no matching user.

Result:

| payment_id | user_id | amount |   id | name  |
| ---------: | ------: | -----: | ---: | ----- |
|          1 |     101 |    500 |  101 | Jugal |
|          2 |     102 |    700 |  102 | Rahul |
|          3 |     103 |    300 | NULL | NULL  |


Notice:

payment 3
user_id = 103

There is no user 103, but the payment still appears.

The user columns become:

NULL
Easy memory trick
FROM payments p
LEFT JOIN users u

means:

KEEP EVERYTHING FROM payments
        ↓
       LEFT

while matching data from users.

JOIN types in one picture

INNER JOIN
    ↓
Only matching rows

LEFT JOIN
    ↓
ALL left rows
+ matching right rows

RIGHT JOIN
    ↓
ALL right rows
+ matching left rows

So if you want all payments, even payments whose user doesn't exist, use:

SELECT *
FROM payments p
LEFT JOIN public.users u
ON p.user_id = u.id;


Define :::::::::::::::::::::::::::::::::::


Yes, exactly! ✅

LEFT JOIN means:

Show ALL rows from the LEFT table, even if there is no matching row in the right table.

Example:

FROM payments p
LEFT JOIN users u
ON p.user_id = u.id

Here:

payments = LEFT table
users    = RIGHT table

If match:

payment → user
  101  →  101 ✅

If no match:

payment → user
  103  →  NULL ❌

But the payment row still appears.

Remember:

LEFT JOIN = Left table never loses its rows. ✅