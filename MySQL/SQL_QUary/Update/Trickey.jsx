🔥 1. Update single row

Q: Update age of user with id = 5 to 30.

UPDATE users
SET age = 30
WHERE id = 5;
🔥 2. Update multiple rows

Q: Increase age by 5 for all users.

UPDATE users
SET age = age + 5;
🔥 3. Dangerous update (no WHERE)

Q: What happens?

UPDATE users
SET age = 40;

👉 All rows updated ❗

🔥 4. Conditional update

Q: Set age to 18 if age < 18

UPDATE users
SET age = 18
WHERE age < 18;
🔥 5. CASE WHEN update (very important)

Q: Normalize age:

<18 → 18

60 → 60

UPDATE users
SET age = CASE
    WHEN age < 18 THEN 18
    WHEN age > 60 THEN 60
    ELSE age
END;
🔥 6. Update using another table

Q: Copy salary from backup table

UPDATE employees e
SET salary = b.salary
FROM employees_backup b
WHERE e.id = b.id;
🔥 7. Update with subquery

Q: Set age = average age

UPDATE users
SET age = (
    SELECT AVG(age) FROM users
);
🔥 8. Update with JOIN logic

Q: Increase salary of employees in IT department

UPDATE employees e
SET salary = salary * 1.2
FROM departments d
WHERE e.dept_id = d.id
AND d.name = 'IT';
🔥 9. Increment counter

Q: Increase login count by 1

UPDATE users
SET login_count = login_count + 1
WHERE id = 1;
🔥 10. Update with NULL handling

Q: Set default email if NULL

UPDATE users
SET email = 'unknown@example.com'
WHERE email IS NULL;



🔥 11. Swap values (tricky interview)

Q: Swap age of id 1 and 2

UPDATE users
SET age = CASE
    WHEN id = 1 THEN (SELECT age FROM users WHERE id = 2)
    WHEN id = 2 THEN (SELECT age FROM users WHERE id = 1)
END
WHERE id IN (1,2);



🔥 12. Update JSON field (PostgreSQL)
UPDATE users
SET profile = jsonb_set(profile, '{city}', '"Jammu"')
WHERE id = 1;


🔥 13. Update array field
UPDATE users
SET skills = array_append(skills, 'Node.js')
WHERE id = 1;


🔥 14. Remove array value
UPDATE users
SET skills = array_remove(skills, 'React')
WHERE id = 1;



🔥 15. Update with LIMIT trick (MySQL style)

Q: Update only 1 row

UPDATE users
SET status = 'active'
WHERE status = 'inactive'
LIMIT 1;