1::UPDATE users
set age=69
where id=2

//------------------------------->>>


UPDATE users
set age=60
where id=2
RETURNING *;

::::::::::: If gerntend Return 

UPDATE Users
SET Status = 'Adult'
WHERE Age > 18;

:::Multiply Update 

UPDATE users
SET
    status = 'ADULT',
    name = 'xxnx'
WHERE id = 10
RETURNING *;


Meaning
Find the row where id = 10
Update:
status → 'ADULT'
name → 'xxnx'
RETURNING * returns the updated row immediately



Update users $inc

UPDATE users
SET age = age + 1

WHERE id = 10

RETURNING *;


MongoDB $dec (Decrease)

UPDATE users
SET age = age - 1
WHERE id = 10
RETURNING *;


MongoDB $mul

UPDATE users
SET age = age * 1
WHERE id = 10
RETURNING *;


UPDATE users
SET
    age = age + 1,
    salary = salary * 2
WHERE id = 10
RETURNING *;



| MongoDB               | PostgreSQL            |
| --------------------- | --------------------- |
| `$inc: {age:1}`       | `age = age + 1`       |
| `$inc: {age:-1}`      | `age = age - 1`       |
| `$mul: {salary:2}`    | `salary = salary * 2` |
| `$set:{name:"Jugal"}` | `SET name = 'Jugal'`  |
