Easy Memory Trick
$name → only the name field.
$age → only the age field.
$$ROOT → whole document.

Think:

$$ROOT = current document

Just like:

{
  name: "Karan",
  age: 19,
  country: "India"
}

MongoDB puts this entire object wherever you use $$ROOT.



Interview answer

$$ROOT is a MongoDB aggregation variable that represents the entire current document, including all its fields. It is commonly used with $push to keep full documents inside grouped results.