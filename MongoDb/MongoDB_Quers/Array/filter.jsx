Perfect 🔥 — $filter is the next powerful array operator after $map.

🧠 What is $filter?

👉 $filter = “loop through array and keep only matching elements”

🔥 Syntax
{
  $filter: {
    input: <array>,
    as: "variable",
    cond: <condition>
  }
}

📌 Meaning

| Field   | Meaning                                 |
| ------- | --------------------------------------- |
| `input` | Array to process                        |
| `as`    | Variable name (like `x`)                |
| `cond`  | Condition (true → keep, false → remove) |




db.users.aggregate([
  {
    $project: {
      hobbies: {
        $filter: {
          input: "$hobbies",
          as: "h",
          cond: {
            $not: {
              $in: ["$$h", ["youtuber", "game chang video"]]
            }
          }
        }
      }
    }
  }
])
