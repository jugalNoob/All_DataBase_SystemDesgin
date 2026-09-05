Example:

db.manapis.find().sort({
    age: 1,
    salary: -1,
    name: 1
})
First sort by age (ascending)
If ages are equal, sort by salary (descending)
If both are equal, sort by name (ascending)

So multiple sort fields are supported, but they must all be inside one object, not passed as separate arguments.