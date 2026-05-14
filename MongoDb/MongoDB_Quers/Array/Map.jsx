
👉 This is production-level logic 🔥

🧠 Key Variables

| Variable  | Meaning                             |
| --------- | ----------------------------------- |
| `$$this`  | current element (auto in `$reduce`) |
| `$$value` | accumulated result                  |
| `$$h`     | custom variable (from `$map`)       |


db.manapis.aggregate([
  {
    $project: {
      hobbiesUpper: {
        $map: {
          input: "$hobbies",
          as: "h",
          in: { $toUpper: "$$h" }
        }
      }
    }
  }
])


db.manapis.aggregate([
  {
    $set: {
      hobbies: {
        $map: {
          input: "$hobbies",
          as: "h",
          in: { $toUpper: "$$h" }
        }
      }
    }
  }
])
