| Method             | Syntax                    | What it does              | Example                          |
| ------------------ | ------------------------- | ------------------------- | -------------------------------- |
| `find()`           | `db.col.find(query)`      | Fetch documents           | `db.manapis.find({age:25})`      |
| `pretty()`         | `.pretty()`               | Format output nicely      | `db.manapis.find().pretty()`     |
| `limit()`          | `.limit(n)`               | Limit number of docs      | `.limit(5)`                      |
| `skip()`           | `.skip(n)`                | Skip first N docs         | `.skip(10)`                      |
| `sort()`           | `.sort({field:1/-1})`     | Sort ascending/descending | `.sort({age:1})`                 |
| `count()` ⚠️       | `.count()`                | Count docs (deprecated)   | `.count()`                       |
| `countDocuments()` | `db.col.countDocuments()` | Accurate count            | `db.manapis.countDocuments()`    |
| `batchSize()`      | `.batchSize(n)`           | Controls docs per batch   | `.batchSize(2)`                  |
| `forEach()`        | `.forEach(fn)`            | Loop over docs            | `.forEach(doc=>print(doc.name))` |
| `toArray()`        | `.toArray()`              | Convert cursor to array   | `.toArray()`                     |
| `next()`           | `.next()`                 | Get next document         | `.next()`                        |
| `hasNext()`        | `.hasNext()`              | Check if more docs exist  | `.hasNext()`                     |
| `projection`       | `find({}, {field:1})`     | Select specific fields    | `{name:1}`                       |
