db.orders.aggregate([
  {
    $match: {
     age:{$gt:18}
    }
  },
  {
    $group: {
      _id: "$age",
      totalSpent: { $sum: 1 }
    }
  },
  {
    $merge: {
      into: "user_spending_report"
    }
  }
])


MongoDB Query Correction




🧠 What happens here?

MongoDB will:

Step 1

Filter completed orders

Step 2

Group by user

Step 3

Generate result like:

{ _id: 1, totalSpent: 5000 }
{ _id: 2, totalSpent: 3000 }
Step 4

Store into:

user_spending_report collection



🧠 Why NOT just use $group?

Because $group:

only returns result
not stored anywhere

👉 $merge = persists results

⚡ $merge vs $out (Interview Favorite)
Feature	$merge	$out
Update existing data	✅ Yes	❌ No
Insert new data	✅ Yes	❌ Replaces whole collection
Production safe	✅ Yes	⚠️ risky
Use case	ETL, dashboards	batch overwrite