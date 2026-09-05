HAVING works with grouped data.

First, GROUP BY makes groups. Then HAVING filters those groups.

Simple flow
FROM → read table
WHERE → filter rows before grouping
GROUP BY → make groups
HAVING → filter groups after aggregation
SELECT → show result


1. What is aggregation in SQL?
Aggregation means combining many rows and calculating summary values like COUNT, SUM, AVG, MIN, and MAX.

2. What does COUNT() do?
COUNT() counts rows or values.
Example: SELECT COUNT(*) FROM users;

3. What does SUM() do?
SUM() adds numeric values.
Example: SELECT SUM(salary) FROM employees;

4. What does AVG() do?
AVG() gives the average of numeric values.
Example: SELECT AVG(age) FROM users;

5. What does MIN() do?
MIN() returns the smallest value.
Example: SELECT MIN(age) FROM users;

6. What does MAX() do?
MAX() returns the largest value.
Example: SELECT MAX(age) FROM users;

7. What is GROUP BY?
GROUP BY collects rows with the same value into one group.
Example: SELECT name, COUNT(*) FROM users GROUP BY name;

8. What is HAVING?
HAVING filters grouped data after GROUP BY.
Example: SELECT name, COUNT(*) FROM users GROUP BY name HAVING COUNT(*) > 1;

9. What is the difference between WHERE and HAVING?
WHERE filters rows before grouping.
HAVING filters groups after grouping.