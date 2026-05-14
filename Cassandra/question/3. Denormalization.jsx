🧠 3. Denormalization
👉 What it means

👉 Store same data in multiple tables

❌ SQL Thinking
Normalize data
Use joins
✅ Cassandra Approach
users_by_id
users_by_email
users_by_country


👉 Same data stored multiple times

🔥 Why?
No joins
Faster reads
⚠️ Tradeoff
More storage
Update multiple tables
🧠 Interview Line

“Cassandra favors denormalization to optimize read performance and avoid joins.