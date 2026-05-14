| MongoDB Operator                         | SQL Equivalent | Example SQL                                             |
| ---------------------------------------- | -------------- | ------------------------------------------------------- |
| `$eq` (equals)                           | `=`            | `SELECT * FROM table WHERE age = 30;`                   |
| `$ne` (not equals)                       | `!=` or `<>`   | `SELECT * FROM table WHERE color <> 'red';`             |
| `$gt` (greater than)                     | `>`            | `SELECT * FROM table WHERE price > 10;`                 |
| `$gte` (greater than or equal)           | `>=`           | `SELECT * FROM table WHERE score >= 90;`                |
| `$lt` (less than)                        | `<`            | `SELECT * FROM table WHERE quantity < 100;`             |
| `$lte` (less than or equal)              | `<=`           | `SELECT * FROM table WHERE quantity <= 100;`            |
| `$in` (matches any in array)             | `IN (...)`     | `SELECT * FROM table WHERE category IN ('A', 'B');`     |
| `$nin` (does **not** match any in array) | `NOT IN (...)` | `SELECT * FROM table WHERE category NOT IN ('A', 'B');` |
