6. Unwinding Arrays
$unwind – Flattens arrays into separate documents for further processing.



1️⃣ What is $unwind?

$unwind deconstructs an array field from a document.

Each element of the array becomes a separate document in the aggregation output.

Think of it as “flattening an array into multiple rows”.

db.manapis.aggregate([
  { 
    $unwind: { 
      path: "$hobbies", 
      includeArrayIndex: "hobbyIndex" 
    } 
  }
])


db.manapis.aggregate([
  { $unwind: "$hobbies" }
])