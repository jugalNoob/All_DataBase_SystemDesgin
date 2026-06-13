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