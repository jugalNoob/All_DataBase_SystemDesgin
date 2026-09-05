| Feature                   | Example                                            |
| ------------------------- | -------------------------------------------------- |
| Select columns            | `SELECT id, name FROM users;`                      |
| All columns               | `SELECT * FROM users;`                             |
| Filtering                 | `WHERE age > 25`                                   |
| Sorting                   | `ORDER BY age DESC`                                |
| Aggregation               | `COUNT(*), SUM(...), AVG(...), MIN(...), MAX(...)` |
| Grouping                  | `GROUP BY age HAVING COUNT(*) > 1`                 |
| Distinct                  | `SELECT DISTINCT age`                              |
| Pagination                | `LIMIT 10 OFFSET 20`                               |
| Joins                     | `INNER, LEFT, RIGHT, FULL JOIN`                    |
| Subqueries                | `WHERE id IN (SELECT ...)`                         |
| Window functions          | `RANK(), ROW_NUMBER(), SUM() OVER(...)`            |
| PostgreSQL date functions | `EXTRACT(YEAR FROM date)`                          |



update users 

set age=age+1,
    name='jugal'
where id ='49600c6c-b7b1-4177-806e-193b4668280b'