SELECT age , Max(age) FROM public.users
group by age
ORDER By age ASC




1️⃣ Query


SELECT age, COUNT(age)
FROM public.users
GROUP BY age;
Meaning

👉 Group rows by age
👉 Count how many users in each age

Step-by-step

Group Created

20 → Ram, Shyam
25 → Aman
30 → Ravi, Karan

| age | count |
| --- | ----- |
| 20  | 2     |
| 25  | 1     |
| 30  | 2     |




Why age is allowed here?

Because:

GROUP BY age

means every result row represents ONE age group.

So PostgreSQL can safely show age.

2️⃣ Query
SELECT COUNT(age)
FROM public.users
GROUP BY age;
Meaning

👉 Group by age
👉 Only show counts

Output
count
2
1
2
Problem

You don't know:

which count belongs to which age.

Because age column is not selected.

3️⃣ Query
SELECT COUNT(age)
FROM public.users;
Meaning

👉 Count ALL non-null ages in entire table.

NO grouping happens.

Output
count
5


| Query                                 | Grouping? | Output Type     |
| ------------------------------------- | --------- | --------------- |
| `SELECT age, COUNT(age) GROUP BY age` | YES       | Count per age   |
| `SELECT COUNT(age) GROUP BY age`      | YES       | Only counts     |
| `SELECT COUNT(age)`                   | NO        | One total count |

