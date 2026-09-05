select 
	 ROW_NUMBER()  OVER(PARTITION BY age order by name ASC) as jugalsharma,
     id,
	 name,
	 age
from users


| id | name  | age |
| -- | ----- | --- |
| 1  | Jugal | 25  |
| 2  | Amit  | 25  |
| 3  | Rohit | 30  |
| 4  | Sonu  | 30  |
| 5  | Ankit | 25  |
| 6  | Deep  | 35  |


Step 1: PARTITION BY age

SQL creates separate groups:

| id | name  |
| -- | ----- |
| 1  | Jugal |
| 2  | Amit  |
| 5  | Ankit |


Age = 30

| id | name  |
| -- | ----- |
| 3  | Rohit |
| 4  | Sonu  |

Age = 35
id	name
6	Deep
Step 2: ORDER BY name ASC inside each age group
Age = 25

Sorted names:

name
Amit
Ankit
Jugal

Assign row numbers:

| row_number | name  |
| ---------- | ----- |
| 1          | Amit  |
| 2          | Ankit |
| 3          | Jugal |



Age = 30
row_number

| row_number | name  |
| ---------- | ----- |
| 1          | Rohit |
| 2          | Sonu  |

| jugalsharma | id | name  | age |
| ----------- | -- | ----- | --- |
| 1           | 2  | Amit  | 25  |
| 2           | 5  | Ankit | 25  |
| 3           | 1  | Jugal | 25  |
| 1           | 3  | Rohit | 30  |
| 2           | 4  | Sonu  | 30  |
| 1           | 6  | Deep  | 35  |


Notice:

Age 25 → 1,2,3
Age 30 → 1,2
Age 35 → 1

The numbering restarts for every age because of:

PARTITION BY age

Interview Trick

Without PARTITION BY:

ROW_NUMBER() OVER(ORDER BY name)

Result:

1,2,3,4,5,6...

With PARTITION BY age:

ROW_NUMBER() OVER(PARTITION BY age ORDER BY name)

Result:

Age 25 → 1,2,3
Age 30 → 1,2
Age 35 → 1

A common interview use case is:

SELECT *
FROM (
    SELECT *,
           ROW_NUMBER() OVER(
               PARTITION BY age
               ORDER BY id DESC
           ) rn
    FROM users
) t
WHERE rn = 1;

This returns one row per age group (the row with the highest id for each age). This pattern appears frequently in SQL interviews.
