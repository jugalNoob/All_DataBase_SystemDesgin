//Explain status Impornat 

db.users.aggregate([
  {
    $addFields: {
      newField: value
    }
  }
])


db.users.aggregate([
  {
    $addFields: {
      status: "Pass"
    }
  }
])




Example 2: Calculate Total
Collection
{
  name: "Ajay",
  math: 80,
  english: 70
}



Query


db.users.aggregate([
  {
    $addFields: {
      total: {
        $add: ["$math", "$english"]
      }
    }
  }
])
Output
{
  name: "Ajay",
  math: 80,
  english: 70,
  total: 150
}



Query


db.users.aggregate([
  {
    $addFields: {
      skillCount: {
        $size: "$skills"
      }
    }
  }
])
Output
{
  name: "Ajay",
  skills: ["Node", "MongoDB", "Redis"],
  skillCount: 3
}


db.users.aggregate([
  {
    $addFields: {
      fullName: {
        $concat: ["$firstName", " ", "$lastName"]
      }
    }
  }
])