
db.manapis.find({
  $expr: {
    $gt: ["$price", "$age"]
  }
})


db.manapis.find({
  name: /^.{4}$/
})


| Regex       | Meaning                                                                               |
| ----------- | ------------------------------------------------------------------------------------- |
| `/.{4}/`    | Contains any sequence of 4 consecutive characters (effectively strings of length ≥ 4) |
| `/^.{4}$/`  | Exactly 4 characters                                                                  |
| `/^.{4,}$/` | At least 4 characters                                                                 |


::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::




1. Contains 5 consecutive characters
db.manapis.find({
  name: /...../i
})

Matches:

Johns
Rahul
Jugal
AmitK

It simply checks whether there are 5 characters in a row anywhere in the string.

2. Exactly 5 characters


db.manapis.find({
  name: /^.....$/i
})

or, more commonly:


db.manapis.find({
  name: /^.{5}$/i
})
✅ The name must contain exactly 5 characters.
Both mean:

^ → start of string
. → any character
{5} → exactly 5 times
$ → end of string


^      Start of the string
.      Any single character
{5}    Exactly 5 times
$      End of the string
i      Case-insensitive


Examples:

✅ Matches:

Jugal
Rahul
AmitK

❌ Doesn't match:

Raj
Jonathan
3. Invalid regex
/^{5}$/

❌ This is invalid because {5} must follow something to repeat.

Correct:

/^. {5}$/   // without the space: /^.{5}$/
4. At least 5 characters
db.manapis.find({
  name: /^.{5}/i
})

Matches:

Jugal
Rahul
Jonathan

Doesn't match:

Raj
5. Between 1 and 5 characters

To match names whose entire length is between 1 and 5 characters:

db.manapis.find({
  name: /^.{1,5}$/
})

Examples:

✅

A
Raj
John
Jugal

❌

Jonathan
Alexander

Your version:

/^.{1,5}/

does not limit the total string length because there is no $ at the end. It just checks that the string starts with 1–5 characters, which almost every non-empty string does.