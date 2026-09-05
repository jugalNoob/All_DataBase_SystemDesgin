7. $replaceRoot

This is very important.

It replaces the entire current document.

Suppose:

{
  name: "Jugal",
  profile: {
    age: 26,
    city: "Jammu"
  }
}

Pipeline:

{
  $replaceRoot: {
    newRoot: "$profile"
  }
}

Result:

{
  age: 26,
  city: "Jammu"
}

Everything outside profile disappears.



8. $replaceWith

Modern alternative to $replaceRoot.

{
  $replaceWith: "$profile"
}

Same idea:

old document
     ↓
$replaceWith
     ↓
new document