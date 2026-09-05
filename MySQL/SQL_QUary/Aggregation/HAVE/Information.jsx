Difference Between WHERE and HAVING

| Keyword  | Works On     | Used Before/After Group |
| -------- | ------------ | ----------------------- |
| `WHERE`  | normal rows  | before grouping         |
| `HAVING` | grouped rows | after grouping          |

Flow of SQL

SELECT
FROM
WHERE
GROUP BY
HAVING
ORDER BY

Example Table

users

| id | city   | age |
| -- | ------ | --- |
| 1  | Delhi  | 20  |
| 2  | Delhi  | 25  |
| 3  | Mumbai | 30  |
| 4  | Mumbai | 35  |
| 5  | Pune   | 22  |


GROUP BY Example
SELECT city, COUNT(*) 
FROM users
GROUP BY city;

Result:



| city   | count |
| ------ | ----- |
| Delhi  | 2     |
| Mumbai | 2     |
| Pune   | 1     |
