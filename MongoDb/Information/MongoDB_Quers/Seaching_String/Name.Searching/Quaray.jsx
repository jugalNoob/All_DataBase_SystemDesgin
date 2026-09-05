Sure. Let's focus only on name searching with Regex.

Assume data:


[
  { name: "Jugal" },
  { name: "Junaid" },
  { name: "Arjun" },
  { name: "Kamal" }
]

1. Contains "ju"

db.users.find({
  name: /ju/i
})

Meaning:

Find "ju" anywhere in the name

Matches:

Jugal
Junaid
Arjun

Why?

Jugal  → Ju found at beginning
Junaid → Ju found at beginning
Arjun  → ju found inside

The i means case-insensitive:

JU
Ju
ju
jU

all match.


2. Starts With "ju"
db.users.find({
  name: /^ju/i
})

^ means:

Start of string

Matches:

Jugal
Junaid

Does NOT match:

Arjun

because "ju" is not at the beginning.

Think:

^ju
 ↑
 must start here





 3. Ends With "al"
db.users.find({
  name: /al$/i
})

$ means:

End of string

Matches:

Jugal
Kamal

Does NOT match:

Junaid
Arjun

Think:

al$
  ↑
 must end here




 4. Starts With J and Ends With l


db.users.find({
  name: /^J.*l$/i
})

Matches:

Jugal

Explanation:

^J     => starts with J
.*     => anything in middle
l$     => ends with l






db.users.find({ // start with j  and with j
  name: /^J.*l$/i
})


Examples

Data:

[
  { name: "jal" },
  { name: "jbl" },
  { name: "jugal" },
  { name: "jl" }
]

Query:

db.registers.find({
  name: /^j.l$/i
})

Result:

[
  { name: "jal" },
  { name: "jbl" }
]



5. Name Contains "an"
db.users.find({
  name: /an/i
})

Matches:

Junaid
Ankit
Karan


6. Name Length = 5 Characters

db.users.find({
  name: /^.....$/
})

Each . means one character.

Matches:

Jugal
Kamal
Interview Favorite

Starts with "J":

db.users.find({
  name: /^J/i
})

Ends with "a":

db.users.find({
  name: /a$/i
})

Contains "ug":

db.users.find({
  name: /ug/i
})

These three regex patterns (/text/, ^, $) are the most common MongoDB name-search questions in interviews.