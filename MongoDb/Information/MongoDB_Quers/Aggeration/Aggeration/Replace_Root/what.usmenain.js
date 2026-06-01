$replaceRoot is one of the most useful aggregation stages when working with nested documents, especially after $lookup, $unwind, and complex transformations.

What is $replaceRoot?

Normally, MongoDB returns the entire document:

{
  _id: 1,
  name: "Jugal",
  address: {
    city: "Delhi",
    country: "India"
  }
}

With $replaceRoot, you can replace the entire 
document with another document.





Basic Syntax
{
  $replaceRoot: {
    newRoot: <document>
  }
}

newRoot becomes the new document.

