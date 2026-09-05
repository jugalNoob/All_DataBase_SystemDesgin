
0 . Update All ?
update users
set name ='jugal'



0 . Update With pluse and Multi ?
update users 
set name='jugal'
where age =22
limit 10
Returning * 

1.Add New Fields
update users 
set status=''



Tricky Interview Questions


Q1. What happens if you forget WHERE?
UPDATE users
SET name = 'Jugal';

Answer: Every row in the table is updated.

Q2. Can we update using another column?
UPDATE users
SET salary = salary * 1.10
WHERE department = 'IT';

Increases the salary of all IT employees by 10%.

Q3. Can we use expressions?
UPDATE users
SET age = age + 5;

Yes.

You can also do:

UPDATE users
SET salary = salary * 2;
Q4. Can we use CASE?

Yes.

UPDATE users
SET salary =
CASE
    WHEN age < 25 THEN 20000
    WHEN age < 35 THEN 30000
    ELSE 50000
END;

Updates different rows with different values.

Q5. Update with a JOIN

Suppose:

users
id	name	city_id
1	Jugal	2
2	Karan	1
cities
id	city
1	Delhi
2	Mumbai

Update each user's city name:

UPDATE users u

JOIN cities c

ON u.city_id = c.id

SET u.city_name = c.city;

Q6. Update using a subquery

UPDATE users

SET age = (
    SELECT MAX(age)
    FROM employees
)

WHERE id = 5;

Sets the user's age to the maximum age
 from the employees table.

Q7. Update only the first 5 rows

UPDATE users

SET age = age + 1

ORDER BY id

LIMIT 5;

Only the first five rows
 (based on id) are updated.

Q8. Swap values

UPDATE users

SET first_name = last_name,

    last_name = first_name;

❌ This does not swap values correctly in many
 SQL databases because the assignments are
  evaluated together based on the original 
  row values.

A safer approach is:

UPDATE users
SET first_name = (@temp := first_name),
    first_name = last_name,
    last_name = @temp;

Or use a temporary column if user variables
 are not appropriate.

Q9. Update NULL values

UPDATE users

SET phone = 'Not Available'

WHERE phone IS NULL;

Q10. Update with EXISTS
UPDATE users u
SET status = 'Active'
WHERE EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
);

Only users who have at least one order become Active.