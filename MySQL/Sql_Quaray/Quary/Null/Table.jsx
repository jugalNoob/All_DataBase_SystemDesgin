| Condition type     | NULL behavior                  |
| ------------------ | ------------------------------ |
| `=, >, <, BETWEEN` | NULL is ignored (not returned) |
| `IS NULL`          | explicitly matches NULL        |
| `IS NOT NULL`      | explicitly removes NULL        |
