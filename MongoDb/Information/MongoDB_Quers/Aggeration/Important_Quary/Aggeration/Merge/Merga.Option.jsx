🚀 Example 2: Upsert Mode (VERY IMPORTANT)

👉 This is production-grade behavior

{
  $merge: {
    into: "user_spending_report",
    on: "_id",
    whenMatched: "merge",
    whenNotMatched: "insert"
  }
}
🧠 Meaning
Option	Meaning
on	match key
whenMatched	update existing row
whenNotMatched	insert new row
🚀 Real Use Case

👉 Daily cron job runs every night:

recompute analytics
update dashboard tables

So data is always precomputed.