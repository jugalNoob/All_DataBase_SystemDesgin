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
