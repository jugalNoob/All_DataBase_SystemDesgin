MongoDB $concat Operator
MongoDB $strcasecmp Operator
MongoDB $toUpper Operator
MongoDB $toLower Operator
$substrCP (aggregation) operator in MongoDB

📝 MongoDB String Operators (Aggregation)


| Operator      | Description                                               | Example                                                                                                  |
| ------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `$concat`     | Concatenates **two or more strings**                      | `{ $concat: ["$firstName", " ", "$lastName"] }` → combines first and last name                           |
| `$strcasecmp` | Compares **two strings case-insensitively**               | `{ $strcasecmp: ["$name1", "$name2"] }` → returns 0 if equal, <0 if first < second, >0 if first > second |
| `$toUpper`    | Converts a string to **uppercase**                        | `{ $toUpper: "$name" }` → "jugal" becomes "JUGAL"                                                        |
| `$toLower`    | Converts a string to **lowercase**                        | `{ $toLower: "$NAME" }` → "NAME" becomes "name"                                                          |
| `$substrCP`   | Returns a **substring using code points** (Unicode-aware) | `{ $substrCP: ["$name", 0, 4] }` → returns first 4 characters of `name`                                  |




| Operator      | Description                                 | Example & Explanation                                                                                              |
| ------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `$concat`     | Combine **two or more strings**             | `{ $concat: ["$firstName", " ", "$lastName"] }` → `"John Doe"` if firstName="John" and lastName="Doe"`             |
| `$strcasecmp` | Compare **two strings case-insensitively**  | `{ $strcasecmp: ["$name1", "$name2"] }` → returns: <br> `0` if equal, `<0` if name1 < name2, `>0` if name1 > name2 |
| `$toUpper`    | Convert string to **uppercase**             | `{ $toUpper: "$name" }` → `"jugal"` becomes `"JUGAL"`                                                              |
| `$toLower`    | Convert string to **lowercase**             | `{ $toLower: "$NAME" }` → `"NAME"` becomes `"name"`                                                                |
| `$substrCP`   | Get **substring using Unicode code points** | `{ $substrCP: ["$name", 0, 4] }` → first 4 characters of `name` <br> `"Jugal"` → `"Juga"`                          |




Bonus Examples (Real-World Usage)

Full Name in Uppercase

db.manapis.aggregate([
  { 
    $project: {
      fullNameUpper: { $toUpper: { $concat: ["$firstName", " ", "$lastName"] } }
    } 
  }
])


Check if Two Names Match (case-insensitive)

db.manapis.aggregate([
  {
    $project: {
      isSameName: { $eq: [ { $strcasecmp: ["$firstName", "$nickName"] }, 0 ] }
    }
  }
])


Extract First 3 Letters of Hobby

db.manapis.aggregate([
  { 
    $project: {
      firstHobbyLetters: { $substrCP: ["$hobbies", 0, 3] }
    }
  }
])


💡 Tip for Interviews:

$concat + $toUpper/$toLower → very common for normalizing names or emails.

$substrCP → useful for prefix search or string truncation.

$strcasecmp → useful for case-insensitive comparison in aggregation pipelines.


💡 Notes:

These are string expression operators used in aggregation pipelines ($project, $addFields, $group).

$substrCP is Unicode-safe, unlike $substrBytes.

$concat can combine multiple fields or strings, e.g., for full names or addresses.

If you want, I can make a complete MongoDB Aggregation Operators Cheat Sheet, combining:

Date Operators

Arithmetic Operators

Array Operators

Field Update Operators

String Operators

…all in one big table, ready for interview prep.