🔥 1. Basic UPDATE Syntax


UPDATE table_name
SET column1 = value1,
    column2 = value2
WHERE condition;



🔴 2. Simple UPDATE Example
Table: users


id	name	age
1	Alice	20
2	Bob	25
Update one row:
UPDATE users
SET age = 30
WHERE id = 1;

Result:

id	name	age
1	Alice	30



🔥 3. UPDATE multiple rows (list update)


UPDATE users
SET age = 18
WHERE age < 18;

👉 Updates ALL rows matching condition

🔥 4. UPDATE multiple columns
UPDATE users
SET name = 'John',
    age = 28
WHERE id = 2;


🔥 5. UPDATE without WHERE (DANGER ⚠️)


UPDATE users
SET age = 50;

👉 Updates ALL rows in table

Interview trap question ❗

🔥 6. UPDATE using another table (VERY IMPORTANT)


Example: copy salary from employees_backup


UPDATE employees e

SET salary = b.salary

FROM employees_backup b

WHERE e.id = b.id;



👉 Used in real backend systems

🔥 7. Conditional UPDATE (CASE WHEN)
UPDATE users
SET age = CASE
    WHEN age < 18 THEN 18
    WHEN age > 60 THEN 60
    ELSE age
END;

👉 Very common in interviews

🔥 8. UPDATE with RETURNING (PostgreSQL)
UPDATE users
SET age = 40
WHERE id = 1
RETURNING *;

👉 Returns updated row

🔥 9. UPDATE LIST (ARRAY field example in PostgreSQL)


Example table:

users(id, name, skills text[])

Add item to list:

UPDATE users


SET skills = array_append(skills, 'Node.js')

WHERE id = 1;

Remove from list:

UPDATE users

SET skills = array_remove(skills, 'React')
WHERE id = 1;




🔥 10. UPDATE JSON field (very important in modern backend)


UPDATE users

SET profile = jsonb_set(profile, '{city}', '"Jammu"')

WHERE id = 1;

🚀 11. UPDATE using SELECT (subquery)

UPDATE users

SET age = (
    SELECT AVG(age)
    FROM users
)


WHERE id = 1;

