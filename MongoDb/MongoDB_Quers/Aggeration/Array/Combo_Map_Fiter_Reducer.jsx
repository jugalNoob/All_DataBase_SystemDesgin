This is a FAANG-level MongoDB skill combo because it mimics how real systems (like feeds, recommendations, analytics pipelines) process arrays.
I’ll show you $map + $filter + $reduce together in one realistic example so you actually understand it, not memorize it.

🚀 Scenario (Real-world)
You have users like this:
{
  name: "Aman",
  orders: [
    { item: "book", price: 200 },
    { item: "pen", price: 50 },
    { item: "laptop", price: 50000 }
  ]
}

👉 Goal:


Filter expensive items (>100)


Extract only prices


Sum them



🔥 FULL FAANG PIPELINE
db.manapis.aggregate([
  {
    $project: {
      name: 1,

      totalExpensiveSpent: {
        $reduce: {
          input: {
            $map: {
              input: {
                $filter: {
                  input: "$orders",
                  as: "o",
                  cond: { $gt: ["$$o.price", 100] }
                }
              },
              as: "o",
              in: "$$o.price"
            }
          },
          initialValue: 0,
          in: { $add: ["$$value", "$$this"] }
        }
      }
    }
  }
])


🧠 Now break it like FAANG interview 👇

🔹 1. $filter → REMOVE unwanted data
$filter: {
  input: "$orders",
  cond: { $gt: ["$$o.price", 100] }
}

👉 Keeps only expensive items
Output:
[
  { item: "book", price: 200 },
  { item: "laptop", price: 50000 }
]


🔹 2. $map → TRANSFORM data
$map: {
  input: filtered_orders,
  in: "$$o.price"
}

👉 Converts objects → numbers
Output:
[200, 50000]


🔹 3. $reduce → FINAL COMBINE
$reduce: {
  initialValue: 0,
  in: $$value + $$this
}

👉 Adds everything
Output:
50200


🧠 ONE-LINE UNDERSTANDING
👉 Filter → Map → Reduce = “Clean → Transform → Aggregate”

🔥 Mental Model (VERY IMPORTANT)
Think like JS:
orders
  .filter(o => o.price > 100)
  .map(o => o.price)
  .reduce((acc, val) => acc + val, 0)

MongoDB just does the same inside database engine.

🚀 Why FAANG loves this
Because it shows:


Array manipulation inside DB (no backend processing)


Functional programming mindset


Efficient aggregation pipeline design


Scalability thinking (move logic to DB layer)



⚡ Real production use cases
This exact pattern is used in:


🛒 Amazon cart total calculation


🎬 Netflix watch-time analytics


📱 Instagram feed ranking


💰 Banking transaction aggregation



🧠 Interview Answer (short)
If asked:
👉 “Explain $map + $filter + $reduce”
Say:

$filter removes unwanted items, $map transforms data, and $reduce aggregates everything into a single value — similar to functional programming in JavaScript.