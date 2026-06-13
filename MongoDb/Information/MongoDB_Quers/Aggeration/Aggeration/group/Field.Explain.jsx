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





Meaning of Every Field
1️⃣ $group
$group

Aggregation stage used for:

grouping documents

calculations

analytics

2️⃣ _id

_id: "$age"


Meaning

Group documents by age.

MongoDB creates groups like:

20 → group

25 → group

Important

Inside $group:

_id

means:

"group key"

NOT actual MongoDB document _id.

3️⃣ names

names: { $push: "$name" }

Creates array of names.

4️⃣ $push
$push

Pushes values into array.

MongoDB collects:

Jugal
Aman

into:

["Jugal", "Aman"]
Internal Flow

MongoDB internally does:

Read document
      ↓
Check age
      ↓
Find matching group
      ↓
Push name into array
      ↓
Return grouped result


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


