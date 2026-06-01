Example 2: Array of Objects

Document:

{
  name: "Jugal",
  courses: [
    { name: "NodeJS", price: 100 },
    { name: "MongoDB", price: 200 }
  ]
}

Create index:

db.students.createIndex({
  "courses.name": 1
})

Query:

db.students.find({
  "courses.name": "MongoDB"
})

MongoDB can use the index.