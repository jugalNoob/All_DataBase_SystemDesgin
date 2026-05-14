Perfect 🔥 — now you’re entering ADVANCED MongoDB Aggregation (REAL POWER) 🚀

These 3 operators = JavaScript inside MongoDB
👉 $filter → like .filter()
👉 $map → like .map()
👉 $reduce → like .reduce()

🧠 1. $filter (Array Filtering)
👉 Meaning

Filter elements from array based on condition

✅ Syntax
{
  $filter: {
    input: <array>,
    as: "item",
    cond: <condition>
  }
}

🚀 Example
db.users.aggregate([
  {
    $project: {
      filteredScores: {
        $filter: {
          input: "$scores",
          as: "score",
          cond: { $gt: ["$$score", 50] }
        }
      }
    }
  }
]);


👉 Output:

[60, 80, 90]

🛒 Real Use Case

👉 Filter expensive products:

$filter: {
  input: "$products",
  as: "p",
  cond: { $gt: ["$$p.price", 1000] }
}

🧠 2. $map (Transform Array)
👉 Meaning

Modify each element of array

✅ Syntax
{
  $map: {
    input: <array>,
    as: "item",
    in: <expression>
  }
}

🚀 Example
db.users.aggregate([
  {
    $project: {
      updatedScores: {
        $map: {
          input: "$scores",
          as: "score",
          in: { $multiply: ["$$score", 2] }
        }
      }
    }
  }
]);


👉 Output:

[20, 40, 60]

🛒 Real Use Case

👉 Add discount:

$map: {
  input: "$products",
  as: "p",
  in: {
    name: "$$p.name",
    price: { $multiply: ["$$p.price", 0.9] }
  }
}

🧠 3. $reduce (Aggregate Array → Single Value)
👉 Meaning

Convert array into single value

✅ Syntax
{
  $reduce: {
    input: <array>,
    initialValue: <value>,
    in: <expression>
  }
}

🚀 Example (Sum)
db.users.aggregate([
  {
    $project: {
      totalScore: {
        $reduce: {
          input: "$scores",
          initialValue: 0,
          in: { $add: ["$$value", "$$this"] }
        }
      }
    }
  }
]);


👉 Output:

150

🛒 Real Use Case

👉 Total cart value:

$reduce: {
  input: "$cart",
  initialValue: 0,
  in: { $add: ["$$value", "$$this.price"] }
}

⚡ Combine All (VERY POWERFUL 🔥)
🚀 Example: Filter + Map + Reduce

👉 Scenario:

Get products > 1000

Apply discount

Calculate total price

db.users.aggregate([
  {
    $project: {
      totalAmount: {
        $reduce: {
          input: {
            $map: {
              input: {
                $filter: {
                  input: "$products",
                  as: "p",
                  cond: { $gt: ["$$p.price", 1000] }
                }
              },
              as: "p",
              in: { $multiply: ["$$p.price", 0.9] }
            }
          },
          initialValue: 0,
          in: { $add: ["$$value", "$$this"] }
        }
      }
    }
  }
]);


👉 This is production-level logic 🔥

🧠 Key Variables

| Variable  | Meaning              |
| --------- | -------------------- |
| `$$this`  | current element      |
| `$$value` | accumulator (reduce) |
| `$$item`  | custom variable      |


⚠️ Performance Notes
❌ Runs in memory (not indexed)

👉 Use after $match

✅ Best Practice
{ $match: { country: "IN" } }
{ $project: { advancedLogic } }

🎯 Interview Questions

👉 Q1: Difference between $map and $filter
👉 Q2: When to use $reduce instead of $group
👉 Q3: Can these operators use index? (Answer: ❌ No)
👉 Q4: How to optimize pipelines using them?

🧠 Memory Trick

👉

$filter → remove

$map → change

$reduce → combine

🚀 Final Level Insight

👉 These 3 =
MongoDB = JavaScript array engine inside DB

🔥 If you want next level

I can show: