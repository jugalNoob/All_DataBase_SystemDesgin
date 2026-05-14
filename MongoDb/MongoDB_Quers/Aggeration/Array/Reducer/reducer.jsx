🔥 What is $reduce?

👉 It takes an array and reduces it into a single value

Just like JavaScript:

[1,2,3].reduce((acc, curr) => acc + curr, 0)

🧠 MongoDB meaning

“Loop array → combine all values → return one result”

🔥 Basic Syntax
$reduce: {
  input: <array>,
  initialValue: <start_value>,
  in: <expression>
}

💡 Example 1: Sum of numbers
Data:
numbers: [1, 2, 3, 4]

Query:
db.manapis.aggregate([
  {
    $project: {
      total: {
        $reduce: {
          input: "$numbers",
          initialValue: 0,
          in: { $add: ["$$value", "$$this"] }
        }
      }
    }
  }
])

🧠 Simple explanation



| Part      | Meaning                     |
| --------- | --------------------------- |
| `$$value` | accumulator (running total) |
| `$$this`  | current array element       |
| `$add`    | add numbers                 |




💡 Example 2: Join array into string
Data:
hobbies: ["cricket", "coding", "music"]

Query:
db.manapis.aggregate([
  {
    $project: {
      hobbiesString: {
        $reduce: {
          input: "$hobbies",
          initialValue: "",
          in: {
            $concat: [
              "$$value",
              { $cond: [{ $eq: ["$$value", ""] }, "", ", "] },
              "$$this"
            ]
          }
        }
      }
    }
  }
])

🧠 Simple meaning

👉 “Join array into one string with commas”

Output:

"cricket, coding, music"

🔥 Easy mental model

Think $reduce like:

let result = initialValue;

for (let item of array) {
  result = combine(result, item);
}

return result;

🚀 When to use $reduce

Use it when you want:

Sum numbers
Join strings
Build custom logic on arrays
Convert array → single value
⚡ Interview shortcut answer

👉 $reduce = “loop array and build single output value”