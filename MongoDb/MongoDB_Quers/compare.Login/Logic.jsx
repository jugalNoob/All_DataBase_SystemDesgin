| Category         | Operators / Features                                                  |
| ---------------- | --------------------------------------------------------------------- |
| 🟢 Comparison    | `$eq`, `$gt`, `$lt`, `$lte`, `$gte`, `$ne`, `$in`, `$nin`             |
| 🟡 Logical       | `$and`, `$or`, `$not`, `$nor`                                         |
| 🔵 Dates Extract | `$year`, `$month`, `$dayOfMonth`, `$dayOfWeek`, `$week`, `$dayOfYear` |
| 🔁 Transform     | `$dateToString`, `$dateFromString`, `$toDate`                         |
| ➕ Arithmetic     | `$add`, `$subtract`, `$dateDiff`                                      |
| 🕒 Date Update   | `$currentDate`                                                        |
| 🔍 Range Query   | `ISODate(...)`, `$gte`, `$lte`                                        |


🔁 1. COMPARISON OPERATORS

| Operator | Description                                 | Example                              |
| -------- | ------------------------------------------- | ------------------------------------ |
| `$eq`    | Equals                                      | `{ age: { $eq: 30 } }`               |
| `$ne`    | Not equals                                  | `{ color: { $ne: "red" } }`          |
| `$gt`    | Greater than                                | `{ price: { $gt: 10 } }`             |
| `$gte`   | Greater than or equal to                    | `{ score: { $gte: 90 } }`            |
| `$lt`    | Less than                                   | `{ quantity: { $lt: 100 } }`         |
| `$lte`   | Less than or equal to                       | `{ quantity: { $lte: 100 } }`        |
| `$in`    | Field matches any value in array            | `{ category: { $in: ["A", "B"] } }`  |
| `$nin`   | Field does **not** match any value in array | `{ category: { $nin: ["A", "B"] } }` |


Comparison Operators
MongoDB – Comparison Query Operators
MongoDB $cmp Operator
MongoDB – Greater than Operator $gt
MongoDB – Less than Operator $lt
MongoDB – Equality Operator $eq