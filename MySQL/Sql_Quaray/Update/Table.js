| Concept                   | Syntax                                             | Meaning                 | Example                                  | When to Use        |
| ------------------------- | -------------------------------------------------- | ----------------------- | ---------------------------------------- | ------------------ |
| Basic UPDATE              | `UPDATE table SET col=value WHERE condition;`      | Update rows             | `UPDATE users SET age=25 WHERE id=1;`    | Single row update  |
| Multiple columns          | `SET col1=val1, col2=val2`                         | Update many fields      | `SET name='John', age=30`                | Profile update     |
| Multiple rows             | `WHERE age < 18`                                   | Update many records     | `SET age=18 WHERE age < 18`              | Bulk update        |
| No WHERE (danger)         | `UPDATE users SET age=50;`                         | Updates ALL rows        | ⚠️ All users become 50                   | Rare / mistake     |
| Conditional update        | `CASE WHEN`                                        | Logic-based update      | `SET age = CASE WHEN age<18 THEN 18 END` | Rules / validation |
| Update from another table | `UPDATE A SET col = B.col FROM B WHERE A.id=B.id;` | Sync data               | Copy salary from backup                  | Data migration     |
| Return updated row        | `RETURNING *`                                      | Get result after update | `UPDATE users SET age=30 RETURNING *;`   | APIs               |
| Update with subquery      | `SET col = (SELECT ...)`                           | Dynamic update          | `SET age=(SELECT AVG(age) FROM users)`   | Analytics          |
| Increment update          | `SET count = count + 1`                            | Add value               | `SET login_count = login_count + 1`      | counters           |
| Array update (Postgres)   | `array_append()`                                   | Add item in list        | `skills = array_append(skills,'Node')`   | tags/skills        |
| Remove from array         | `array_remove()`                                   | Delete item from list   | `array_remove(skills,'React')`           | cleanup            |
| JSON update               | `jsonb_set()`                                      | Update JSON field       | `jsonb_set(profile,'{city}','"Jammu"')`  | modern apps        |
