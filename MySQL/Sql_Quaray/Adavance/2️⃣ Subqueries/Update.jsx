

UPDATE users
set status='true'
where age > (
      select 
	  AVG(age)
	  from users
 )

 

UPDATE Users
SET Status = 'Adult'
WHERE Age > 18;

::::::::::::::::::::::::::::::::::::


UPDATE users
SET status = 'Above Average'
WHERE age > (
    SELECT AVG(age)
    FROM users
);


/// ---------------------->>

UPDATE table_name
SET column = value
WHERE column > (
    SELECT aggregate_function(column)
    FROM table_name
);



UPDATE products
SET category = 'Expensive'
WHERE price > (
    SELECT AVG(price)
    FROM products
);


Execution Flow
Step 1: Run the subquery
SELECT AVG(price)
FROM products;

Suppose prices are:


| id | price |
| -- | ----- |
| 1  | 100   |
| 2  | 200   |
| 3  | 300   |
| 4  | 400   |



Average:

(100 + 200 + 300 + 400) / 4 = 250

Result of subquery:

250
Step 2: Main query becomes
UPDATE products
SET category = 'Expensive'
WHERE price > 250;
Step 3: Update matching rows

Before:


| id | price | category |
| -- | ----- | -------- |
| 1  | 100   | NULL     |
| 2  | 200   | NULL     |
| 3  | 300   | NULL     |
| 4  | 400   | NULL     |



| id | price | category  |
| -- | ----- | --------- |
| 1  | 100   | NULL      |
| 2  | 200   | NULL      |
| 3  | 300   | Expensive |
| 4  | 400   | Expensive |




Easy Memory Trick
1. Execute INNER query first
2. Get a value (250)
3. Replace subquery with that value
4. Execute OUTER query

So SQL sees:

UPDATE products
SET category = 'Expensive'
WHERE price > 250;

This is called a scalar subquery because the subquery returns a single value (250).

Interviewers often ask:

Which runs first: outer query or subquery?

Answer:

Subquery runs first.
Then its result is used by the outer query.

That's the mental model to use in interviews.





Interview Topic

This query demonstrates:

✅ Subquery (nested query)
✅ Aggregate Function (AVG)
✅ Scalar Subquery (returns one value)
✅ Filtering based on aggregated data
///First Avg age check 
//Second if avg age greatent then avg age all age update 