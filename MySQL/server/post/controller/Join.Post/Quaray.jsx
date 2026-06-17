Insert Sample Data

INSERT INTO users(name,email)

VALUES

('Jugal','jugal@gmail.com'),

('Rahul','rahul@gmail.com'),

('Amit','amit@gmail.com'),

('Rohit','rohit@gmail.com');

INSERT INTO messages(from_user_id,to_user_id,message)


VALUES

(1,2,'Hello Rahul'),

(2,1,'Hi Jugal'),

(1,3,'Hello Amit');

1. INNER JOIN

Only matching records.

SELECT
u.name,
m.message
FROM users u
INNER JOIN messages m
ON u.id = m.from_user_id;

Output:

name	message
Jugal	Hello Rahul
Rahul	Hi Jugal
Jugal	Hello Amit
2. LEFT JOIN

All users, even if they have not sent messages.

SELECT
u.name,
m.message
FROM users u
LEFT JOIN messages m
ON u.id = m.from_user_id;

Output:

name	message
Jugal	Hello Rahul
Jugal	Hello Amit
Rahul	Hi Jugal
Amit	NULL
Rohit	NULL
3. RIGHT JOIN

All messages plus matching users.

SELECT
u.name,
m.message
FROM users u
RIGHT JOIN messages m
ON u.id = m.from_user_id;
4. FULL OUTER JOIN

Everything from both tables.

SELECT
u.name,
m.message
FROM users u
FULL OUTER JOIN messages m
ON u.id = m.from_user_id;
5. Self Join (Important for Chat Apps)

Show sender and receiver names.

SELECT
sender.name AS sender,
receiver.name AS receiver,
m.message
FROM messages m
JOIN users sender
ON sender.id = m.from_user_id
JOIN users receiver
ON receiver.id = m.to_user_id;

Output:

sender	receiver	message
Jugal	Rahul	Hello Rahul
Rahul	Jugal	Hi Jugal
Jugal	Amit	Hello Amit
Interview-Level Query

Get all messages with sender and receiver details:

SELECT
m.id,
sender.name AS sender_name,
receiver.name AS receiver_name,
m.message,
m.created_at
FROM messages m
JOIN users sender
ON sender.id = m.from_user_id
JOIN users receiver
ON receiver.id = m.to_user_id
ORDER BY m.created_at DESC;

After JOINs, learn these in order:

INNER JOIN
LEFT JOIN
RIGHT JOIN
FULL JOIN
SELF JOIN
GROUP BY
HAVING
Subqueries
CTE (WITH)
Window Functions (ROW_NUMBER, RANK, DENSE_RANK)

These are the SQL topics most commonly asked in fresher backend interviews.