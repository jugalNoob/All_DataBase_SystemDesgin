1. Flatten Array

Convert nested arrays into a single array.

Data
{
  name: "Jugal",
  skills: [
    ["NodeJS", "MongoDB"],
    ["Redis", "Kafka"]
  ]
}
Goal
["NodeJS", "MongoDB", "Redis", "Kafka"]

Using $reduce

db.users.aggregate([
  {
    $project: {
      allSkills: {
        $reduce: {
          input: "$skills",
          initialValue: [],
          in: {
            $concatArrays: [
              "$$value",
              "$$this"
            ]
          }
        }
      }
    }
  }
])
Output
{
  allSkills: [
    "NodeJS",
    "MongoDB",
    "Redis",
    "Kafka"
  ]
}