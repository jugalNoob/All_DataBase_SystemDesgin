What $unwind Means

$unwind breaks an array into multiple documents.

Example Data
{
  _id: 1,
  name: "Jugal",
  hobbies: ["Cricket", "Coding", "Reading"]
}
After $unwind
{
  _id: 1,
  name: "Jugal",
  hobbies: "Cricket"
}

{
  _id: 1,
  name: "Jugal",
  hobbies: "Coding"
}

{
  _id: 1,
  name: "Jugal",
  hobbies: "Reading"
}

One document became 3 documents.


:::::::::-------------:::::::::::::::::

db.manapis.aggregate([{$unwind:{path:'$hobbies' 
  , includeArrayIndex:'index'}} , {$limit:1}])



  