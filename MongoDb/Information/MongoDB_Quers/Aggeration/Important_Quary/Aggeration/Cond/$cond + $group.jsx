Perfect — this is next-level MongoDB (interview gold 🔥)
Combining $cond + $group is how real analytics systems work.

🔥 Goal: Use $cond + $group

👉 We’ll group users and count conditionally

✅ Example 1: Count Adults vs Minors
db.manapis.aggregate([
  {
    $group: {
      _id: null,
      adults: {
        $sum: {
          $cond: [
            { $gte: ["$age", 18] },
            1,
            0
          ]
        }
      },
      minors: {
        $sum: {
          $cond: [
            { $lt: ["$age", 18] },
            1,
            0
          ]
        }
      }
    }
  }
])

📊 Output
{
  _id: null,
  adults: 5,
  minors: 3
}

🧠 How it works
Step-by-step:
$group → combines all documents
$cond → checks condition per document
$sum → adds:
1 if true
0 if false

👉 This is called conditional aggregation

🔥 Example 2: Count by Country + Adults
db.manapis.aggregate([
  {
    $group: {
      _id: "$country",
      totalUsers: { $sum: 1 },
      adults: {
        $sum: {
          $cond: [
            { $gte: ["$age", 18] },
            1,
            0
          ]
        }
      }
    }
  }
])

📊 Output
{ _id: "India", totalUsers: 5, adults: 3 }
{ _id: "USA", totalUsers: 4, adults: 2 }

🚀 Example 3: Revenue Segmentation (REAL-WORLD 🔥)
db.orders.aggregate([
  {
    $group: {
      _id: null,
      highValue: {
        $sum: {
          $cond: [{ $gte: ["$amount", 1000] }, 1, 0]
        }
      },
      lowValue: {
        $sum: {
          $cond: [{ $lt: ["$amount", 1000] }, 1, 0]
        }
      }
    }
  }
])

⚡ Why this is VERY IMPORTANT

This pattern is used in:

📊 Dashboards (counts, metrics)
📈 Analytics pipelines
⚡ Real-time systems (Kafka → MongoDB)
💰 Business intelligence
🧩 Visual Flow (SYSTEM DESIGN)
Mongo Documents
      ↓
   $group
      ↓
   $cond (per doc)
      ↓
   $sum aggregation
      ↓
Final metrics (counts)

🔥 Pro Tip (INTERVIEW)

👉 Instead of multiple queries:

count adults
count minors


❌ Bad (multiple DB calls)

✅ Use ONE aggregation with $cond + $group

🎯 One-line Interview Answer

👉 “$cond + $group enables conditional aggregation, allowing us to compute multiple categorized metrics (like counts, sums) in a single query efficiently.”

🚀 Next Level (for YOU)

Since you're building:

Kafka ✅
Redis ✅
Real-time analytics ✅

👉 You can say in interview:

“I use MongoDB aggregation with $cond + $group to compute real-time user segmentation metrics like active users, premium users, etc.”