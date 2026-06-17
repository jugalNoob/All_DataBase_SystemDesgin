| name  | country | id |
| ----- | ------- | -- |
| jugal | India   | 1  |
| jugal | India   | 2  |
| anku  | USA     | 3  |


Query:

SELECT

    name,
    id,
    age,
    country,
    ROW_NUMBER() OVER (ORDER BY country ASC) AS jugal

FROM users;

Step 1: Sort by country
India
India
USA
Step 2: Assign row numbers


| name  | country | id | jugal |
| ----- | ------- | -- | ----- |
| jugal | India   | 1  | 1     |
| jugal | India   | 2  | 2     |
| anku  | USA     | 3  | 3     |





Important Interview Trick  :::::::::::::: ---------------------->>><><><></></></>

Because both first rows have the same country
 (India), PostgreSQL is free to choose their 
 order unless you add another column to break the tie


SELECT
    name,
    id,
    age,
    country,
    ROW_NUMBER() OVER (
        ORDER BY country ASC, id ASC
    ) AS row_num
FROM users;


Now the ordering is deterministic:

India, id=1 → 1
India, id=2 → 2
USA, id=3   → 3
If you want numbering to restart for each country

Use PARTITION BY:

SELECT
    name,
    id,
    age,
    country,
    ROW_NUMBER() OVER (
        PARTITION BY country
        ORDER BY id
    ) AS row_num
FROM users;

Result:


| name  | country | id | row_num |
| ----- | ------- | -- | ------- |
| jugal | India   | 1  | 1       |
| jugal | India   | 2  | 2       |
| anku  | USA     | 3  | 1       |
