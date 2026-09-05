Real-Life Use Case 1: Find Most Popular Hobby
Data



{
  name: "A",
  hobbies: ["Cricket", "Coding"]
}

{
  name: "B",
  hobbies: ["Coding", "Reading"]
}




db.users.aggregate([
  { $unwind: "$hobbies" },
  {
    $group: {
      _id: "$hobbies",
      total: { $sum: 1 }
    }
  },

  {$limit:5}
])

Output



[
  { _id: "Coding", total: 2 },
  { _id: "Cricket", total: 1 },
  { _id: "Reading", total: 1 }
]



This is used in analytics dashboards.