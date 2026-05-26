| MongoDB Operator | SQL Equivalent       | Example MongoDB                                               | Example SQL                                             |
| ---------------- | -------------------- | ------------------------------------------------------------- | ------------------------------------------------------- |
| `$and`           | `AND`                | `{ $and: [ { age: { $gt: 25 } }, { score: { $gte: 90 } } ] }` | `SELECT * FROM table WHERE age > 25 AND score >= 90;`   |
| `$or`            | `OR`                 | `{ $or: [ { age: 25 }, { age: 30 } ] }`                       | `SELECT * FROM table WHERE age = 25 OR age = 30;`       |
| `$not`           | `NOT`                | `{ age: { $not: { $gt: 30 } } }`                              | `SELECT * FROM table WHERE NOT age > 30;`               |
| `$nor`           | `NOT ( ... OR ... )` | `{ $nor: [ { age: 25 }, { age: 30 } ] }`                      | `SELECT * FROM table WHERE NOT (age = 25 OR age = 30);` |


SELECT * FROM table

WHERE age >= 20 AND (score < 50 OR score > 90);