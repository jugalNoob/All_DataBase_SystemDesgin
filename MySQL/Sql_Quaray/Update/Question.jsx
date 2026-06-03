

🧠 Interview Important Points
1. Always use WHERE

Otherwise whole table updated.

2. UPDATE is row-level operation

Unlike SELECT + GROUP BY, UPDATE modifies data directly.

3. Index does NOT speed UPDATE much

Because:

read + modify + write happens
🔥 Real Backend Example
Increase salary for engineers
UPDATE employees
SET salary = salary * 1.1
WHERE role = 'engineer';
💡 Easy Memory Trick
UPDATE = modify existing data
SET     = what to change
WHERE   = which rows



🧠 Interview Key Concepts Covered
1. WHERE vs no WHERE
WHERE → safe
no WHERE → dangerous (updates all rows)
2. Advanced updates
CASE WHEN
JOIN update
subquery update
3. Real backend usage
counters
salary updates
data correction
JSON/array updates
🚀 Easy Memory Trick
UPDATE = modify data
WHERE   = filter rows
SET     = change values