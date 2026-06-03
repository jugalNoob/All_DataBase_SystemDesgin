1::UPDATE users
set age=69
where id=2

//------------------------------->>>


UPDATE users
set age=60
where id=2
RETURNING *;
