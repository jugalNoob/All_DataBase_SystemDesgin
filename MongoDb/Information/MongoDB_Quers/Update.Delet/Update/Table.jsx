| Operator       | Purpose                             | Example                                       |
| -------------- | ----------------------------------- | --------------------------------------------- |
| `$set`         | Set field value                     | `{ $set: { name: "Jugal" } }`                 |
| `$unset`       | Remove field                        | `{ $unset: { age: "" } }`                     |
| `$inc`         | Increase/Decrease value             | `{ $inc: { balance: 100 } }`                  |
| `$mul`         | Multiply value                      | `{ $mul: { salary: 2 } }`                     |
| `$min`         | Update only if new value is smaller | `{ $min: { price: 500 } }`                    |
| `$max`         | Update only if new value is greater | `{ $max: { score: 95 } }`                     |
| `$rename`      | Rename field                        | `{ $rename: { fname: "firstName" } }`         |
| `$currentDate` | Store current date/time             | `{ $currentDate: { updatedAt: true } }`       |
| `$setOnInsert` | Set field only during upsert insert | `{ $setOnInsert: { createdAt: new Date() } }` |




For MongoDB interviews, the most commonly asked update operators are:

$set
$inc
$push
$pull
$addToSet
$setOnInsert
arrayFilters
Positional operator $
$[]
$[identifier]

Mastering these covers most real-world update scenarios.





🧠 Final Interview Line (Use This 💯)

“MongoDB update operators allow partial, atomic updates on documents, which improves performance and ensures consistency in concurrent systems.”

