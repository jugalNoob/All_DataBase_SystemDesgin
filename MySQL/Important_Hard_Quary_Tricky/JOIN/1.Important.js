

SELECT
    p.id,
    p.amount,
    p.user_id,
    u.name
FROM public.payments p
JOIN public.users u
    ON p.user_id = u.id;


    
Payment 
| id | user_id | amount |
| -: | ------: | -----: |
|  1 |     101 |    500 |
|  2 |     102 |    700 |
|  3 |     103 |    300 |


users
|  id | name  |
| --: | ----- |
| 101 | Jugal |
| 102 | Rahul |
| 104 | Amit  |



Your query:

SELECT *
FROM payments p
JOIN public.users u
ON p.user_id = u.id;

Here JOIN means INNER JOIN.

It says:

"Give me payments where p.user_id matches u.id."


| payment_id | user_id | amount |  id | name  |
| ---------: | ------: | -----: | --: | ----- |
|          1 |     101 |    500 | 101 | Jugal |
|          2 |     102 |    700 | 102 | Rahul |


Payment user_id = 103 is removed because there is no user with id = 103.






1. ::::::::::::::::::
select * from  payments p
join public.users u
on p.user_id = u.id


3::::::::::::::::::
SELECT
    u.name AS user_name
FROM public.payments p
JOIN public.users u
    ON p.user_id = u.id;



2::::::::::::::::::::::::
    SELECT
    p.*,
    u.name
FROM public.payments p
JOIN public.users u
    ON p.user_id = u.id;


3 . ::::::::::::::::::::::::::::::::::

    select p.user_id , u.id , u.name from public.payments p
join public.users u
on p.user_id =  u.id