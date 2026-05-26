⚡ Key Concept (VERY IMPORTANT)
| MongoDB  | SQL Equivalent |
| -------- | -------------- |
| `$group` | `GROUP BY`     |
| `_id`    | Group column   |
| `$sum`   | COUNT / SUM    |
| `$avg`   | AVG            |
| `$min`   | MIN            |
| `$max`   | MAX            |



| Field    | Meaning                         |
| -------- | ------------------------------- |
| `minage` | Minimum age                     |
| `maxage` | Maximum age                     |
| `avage`  | Average age                     |
| `counts` | Total number of valid documents |



| Operator    | Work         |
| ----------- | ------------ |
| `$sum`      | Total        |
| `$avg`      | Average      |
| `$min`      | Minimum      |
| `$max`      | Maximum      |
| `$push`     | Add to array |
| `$addToSet` | Unique array |
| `$first`    | First value  |
| `$last`     | Last value   |









🔍 How each column is created
🔹 _id
Defines grouping key
_id: null → one single group (whole table)
🔹 minage: { $min: '$age' }

👉 Picks smallest value
➡️ min(20,30,40) = 20

🔹 maxage: { $max: '$age' }

👉 Picks largest value
➡️ max(20,30,40) = 40

🔹 avage: { $avg: '$age' }

👉 Average
➡️ (20+30+40)/3 = 30

🔹 counts: { $sum: 1 }

👉 Counts rows
➡️ 3 documents

🧠 Real-Life Understanding

Imagine:

👉 You are building a dashboard

Instead of showing all users, you want:

Youngest user
Oldest user
Average age
Total users

👉 $group creates this summary table automatically

🔥 If you change _id
Example:
_id: "$city"

Then output becomes:


| _id (city) | minage | maxage | avage | counts |
| ---------- | ------ | ------ | ----- | ------ |
| Delhi      | 20     | 35     | 27    | 5      |
| Mumbai     | 25     | 40     | 32    | 4      |



