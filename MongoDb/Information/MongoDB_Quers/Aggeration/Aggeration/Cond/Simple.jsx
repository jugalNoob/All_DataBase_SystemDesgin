Good question — $cond is very important in MongoDB aggregation (interview favorite 🔥)

🔥 What is $cond in MongoDB?

👉 $cond = if–else logic inside aggregation pipeline

It lets you do:

“If condition is true → do this, else → do something else”

✅ Syntax (2 ways)
1. Object style (MOST COMMON ✅)
{
  $cond: {
    if: <condition>,
    then: <true-case>,
    else: <false-case>
  }
}

2. Array style (short form)
{
  $cond: [ <condition>, <true-case>, <false-case> ]
}

🔥 Simple Example
Goal:

If age ≥ 18 → "Adult", else → "Minor"


db.manapis.aggregate([{$project:{status:{ 
  $cond:{  if:{$gte:['$age' ,18]} , 
  then:'$name'  , else:0}  }}}])

db.manapis.aggregate([
  {
    $project: {
      condiation: {
        $cond: [
          { $gte: ["$age", 45] },
          { $toUpper: "$name" },
          0
        ]
      }
    }
  }

  

📊 Output Example
{ age: 20 } → { status: "Adult" }
{ age: 15 } → { status: "Minor" }

⚡ Real-world Example (VERY IMPORTANT)
Use case: Safe array handling (your previous question)
{
  $cond: {
    if: { $isArray: "$hobbies" },
    then: { $size: "$hobbies" },
    else: 0
  }
}


👉 Prevents errors in production systems

🧠 How $cond works internally
Mongo evaluates if
If true → runs then
If false → runs else

👉 Only one branch executes (optimized ⚡)

🚀 Advanced Example (Nested $cond)
db.manapis.aggregate([
  {
    $project: {
      category: {
        $cond: {
          if: { $gte: ["$age", 60] },
          then: "Senior",
          else: {
            $cond: {
              if: { $gte: ["$age", 18] },
              then: "Adult",
              else: "Child"
            }
          }
        }
      }
    }
  }
])

🔥 Pro Tip (Cleaner Alternative)

Instead of nested $cond, use $switch 👇

{
  $switch: {
    branches: [
      { case: { $gte: ["$age", 60] }, then: "Senior" },
      { case: { $gte: ["$age", 18] }, then: "Adult" }
    ],
    default: "Child"
  }
}

⚡ Interview-Level Insights
Where $cond is used:
Data transformation (ETL pipelines)
Analytics dashboards
Conditional fields
Data cleaning
💡 Real System Design Use

In your projects (Kafka + Redis + MongoDB):

👉 $cond helps in:

Filtering bad data
Dynamic field creation
Real-time analytics classification
🎯 One-line Interview Answer

👉 “$cond is MongoDB’s conditional operator used in aggregation pipelines to apply if-else logic for transforming and filtering data dynamically.”

If you want next level:
👉 I can show $cond + $group (very powerful 🔥)
👉 OR build real-time user segmentation system (resume level 🚀)