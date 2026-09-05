There are 5 documents, but only 2 departments:

IT
HR

When you run:


Why only 2 documents?

Because there are only 2 unique values in 
the department field.

Think of $group like this:

5 original documents

Group by department

IT → 1 result
HR → 1 result

So 5 documents become 2 groups, and MongoDB
 returns one document for each group.

If there were 3 departments



db.SetwindowFields.aggregate([
  { $sort: { salary: 1 } },
  {
    $group: {
      _id: "$department",
      firstSalary: { $first: "$salary" }
    }
  }
])

{
  _id: 'HR',
  firstSalary: 40000
}

{
  _id: 'IT',
  firstSalary: 25000
}




::::::::: Last Row class :::::::::::::::::::


db.SetwindowFields.aggregate([
  { $sort: { salary: 1 } },
  {
    $group: {
      _id: "$department",
      firstSalary: { $last: "$salary" }
    }
  }
])


{
  _id: 'IT',
  firstSalary: 70000
}

{
  _id: 'IT',
  firstSalary: 70000
}