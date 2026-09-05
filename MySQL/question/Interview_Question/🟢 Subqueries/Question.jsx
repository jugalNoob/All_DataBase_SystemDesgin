| Topic          | Description                        |
| -------------- | ---------------------------------- |
| Subquery       | Query inside another query         |
| Non-Correlated | Runs once                          |
| Correlated     | Runs once for each outer row       |
| EXISTS         | Checks whether rows exist          |
| ANY            | True if at least one value matches |
| ALL            | True if every value matches        |



Common Interview Questions
Q1. Which is usually faster: JOIN or a subquery?

Answer: In many cases, JOIN is faster
 because the query optimizer
  can produce an efficient 
  execution plan. However, 
  performance depends on the 
  query, indexes, and database engine.

Q2. When should you use EXISTS?

Answer: Use EXISTS when you only need to know whether matching rows exist, especially with large tables.

Q3. What is the difference between EXISTS and IN?

Answer:

EXISTS checks whether at least one matching row exists.
IN compares a value against a list of values returned by the subquery.
Q4. What is the difference between ANY and ALL?

Answer:

ANY is true if the condition matches at least one value.
ALL is true only if the condition matches every value returned by the subquery.