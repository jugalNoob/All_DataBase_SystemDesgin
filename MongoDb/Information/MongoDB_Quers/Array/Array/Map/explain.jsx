is used to transform every element of an array and return a new array.

input = array to loop through
as = variable name for each element
$$variable = current element
in = operation to perform on each element

Equivalent JavaScript:

hobbies.map(hh => hh.toUpperCase())


Example Document
{
  name: "Jugal",
  hobbies: ["coding", "cricket", "music"]
}
Step 1: input
input: "$hobbies"

Means:

Take the hobbies array and loop through it.

MongoDB sees:

["coding", "cricket", "music"]
Step 2: as
as: "hh"

Means:

During each loop, call the current item hh.

Similar to JavaScript:

hobbies.map(hh => ...)

You can use any name:

as: "item"
as: "x"
as: "hobby"
as: "abc"

All are valid.

Step 3: $$hh
$$hh

Means:

Give me the current value of the variable named hh.

Loop execution
First iteration
hh = "coding"

So:

$$hh

becomes:

"coding"
Second iteration
hh = "cricket"

So:

$$hh

becomes:

"cricket"
Third iteration
hh = "music"

So:

$$hh

becomes:

"music"
Step 4: $toUpper
$toUpper: "$$hh"

Converts the current hobby to uppercase.

Iterations
"coding"  -> "CODING"
"cricket" -> "CRICKET"
"music"   -> "MUSIC"
Final Output
{
  mapname: ["CODING", "CRICKET", "MUSIC"]
}
Why One $ vs Two $$?
One $
"$hobbies"

means:

Read a field from the document.

Example:

{
  hobbies: ["coding", "music"]
}

"$hobbies" → gets the array.

Two $$
"$$hh"

means:

Read a variable created inside the aggregation stage.

You created:

as: "hh"

So you access it with:

$$hh
Easy Interview Answer
$map

is used to transform every element of an array and return a new array.

input = array to loop through
as = variable name for each element
$$variable = current element
in = operation to perform on each element

Equivalent JavaScript:

hobbies.map(hh => hh.toUpperCase())

MongoDB:

$map: {
  input: "$hobbies",
  as: "hh",
  in: { $toUpper: "$$hh" }
}

They do the same thing.