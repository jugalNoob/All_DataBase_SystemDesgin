select 
     RANK() over(Partition by country order by age ASC) AS jugal,
	 id,
	 name,
	 age,
	 country
from public.users



update users
set age=29
where id  ='f6764540-a412-4f98-a495-68b4a5f533cf'

-- 'f6764540-a412-4f98-a495-68b4a5f533cf'


select * from public.users
where age = 29

:::::::::::::::::::::::::::::::::::::::::::::::::::::::: ::::::::::::::::
SELECT
    RANK() OVER (
        PARTITION BY country
        ORDER BY country ASC
    ) AS jugalsharma,
    name,
    price,
    *
FROM public.users;




Why does every row show 1?

PARTITION BY country splits the data into separate groups.

For your data:

country
Dubia
Dubia
Dubia
GBRoad
Karala
bantalab
janipur
janipur
India

The partitions are:

Partition 1: Dubia
-------------
Dubia
Dubia
Dubia

Partition 2: GBRoad
-------------
GBRoad

Partition 3: Karala
-------------
Karala

Partition 4: bantalab
-------------
bantalab

Partition 5: janipur
-------------
janipur
janipur

Partition 6: India
-------------
India

Inside each partition, you wrote:

ORDER BY country

But every row in a partition has the same country value.

For the Dubia partition:

Dubia
Dubia
Dubia

All values are equal, so they all get the same rank:

country	rank
Dubia	1
Dubia	1
Dubia	1

For janipur:

country	rank
janipur	1
janipur	1

That's why you see:

1
1
1
1
1
1
1
1
1
If you want numbering inside each country

Use ROW_NUMBER() instead:

SELECT
    ROW_NUMBER() OVER (
        PARTITION BY country
        ORDER BY name
    ) AS row_num,
    name,
    country
FROM public.users;

Example output:

country	name	row_num
Dubia	A	1
Dubia	B	2
Dubia	C	3
janipur	D	1
janipur	E	2




::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
🧠 What is PARTITION BY?

👉 PARTITION BY means:

“Divide the rows into groups, and then run the window
 function inside each group separately.”

Think of it like:
🪟 multiple small windows instead of one big window.



SELECT
    id,
    name,
    age,
    AVG(age) OVER(PARTITION BY name) AS JUGALSHARMA
FROM users;


🔍 What happens here?

SQL will:

1. Group rows by name (internally, not GROUP BY)


| name | age |
| ---- | --- |
| A    | 20  |
| A    | 30  |
| B    | 40  |
| B    | 50  |


2. Compute AVG(age) inside each name group:

For A → (20+30)/2 = 25
For B → (40+50)/2 = 45

3. Show result on each row (no row removed)


| id | name | age | JUGALSHARMA |
| -- | ---- | --- | ----------- |
| 1  | A    | 20  | 25          |
| 2  | A    | 30  | 25          |
| 3  | B    | 40  | 45          |
| 4  | B    | 50  | 45          |



👉 “Split data into mini-groups and calculate
 separately in each group”

⚖️ Difference: OVER() vs OVER(PARTITION BY)
1. OVER() (no partition)




select
      id,
	  name,
	  age,
	  AVG(age) over(PARTITION BY name) as JUGALHSRMA
from users




🧠 Easy Analogy
OVER()

👉 One big classroom → one average for all students

PARTITION BY

👉 Many classrooms → each classroom has its own average



🔥 Interview Key Point



| Feature       | GROUP BY | WINDOW FUNCTION |
| ------------- | -------- | --------------- |
| Rows reduced? | ✅ Yes    | ❌ No            |
| Output rows   | Fewer    | Same            |
| Extra column? | No       | Yes             |
| Flexibility   | Low      | High            |
