🔥 1. $filter (MOST IMPORTANT for array filtering)

::: 0 :::
Used inside aggregation $project to filter elements of an array.

✅ Example: Filter hobbies starting with “c”
db.manapis.aggregate([
  {
    $project: {
      filteredHobbies: {
        $filter: {
          input: "$hobbies",
          as: "h",
          cond: { $eq: [{ $substr: ["$$h", 0, 1] }, "c"] }
        }
      }
    }
  }
])




:::: 2 ::::: 


db.manapis.aggregate([
  {
    $project: {
      filteredHobbies: {
        $filter: {
          input: "$hobbies",
          as: "h",
          cond: { $eq: ["$$h", "coding"] }
        }
      }
    }
  }
])



hobbies.filter(hh => hh === "coding")


::: 3 ::::

db.manapis.aggregate([{$project:{namesarray:{ $filter:{ input:'$hobbies' , as:'h' ,  cond:{$eq:['$$h' , 'port']} } }}} , {$limit:2}])



db.manapis.aggregate([{ $project:{ namesarray:{ $filter: 
  { input:'$hobbies' , as:'h' , cond:{ $eq:[ '$$h' ,
     'connect'  ]  }}  } } }])




🧠 Meaning
input → array
as → variable name for each element
cond → condition to keep element

👉 Only hobbies starting with "c" will remain


