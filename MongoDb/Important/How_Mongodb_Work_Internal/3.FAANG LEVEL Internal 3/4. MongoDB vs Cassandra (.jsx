🧠 4. MongoDB vs Cassandra (VERY IMPORTANT SYSTEM DESIGN)
🔥 MongoDB:
Document model
Strong indexing (B-tree)
Flexible schema
Secondary indexes powerful
🔥 Cassandra:
Wide-column store
LSM tree storage
Write-optimized
No joins
⚡ Internal difference:



| Feature     | MongoDB       | Cassandra       |
| ----------- | ------------- | --------------- |
| Storage     | B-tree        | LSM tree        |
| Writes      | moderate fast | extremely fast  |
| Reads       | fast indexed  | fast by key     |
| Schema      | flexible      | strict design   |
| Consistency | tunable       | eventual/strong |



🧠 Key idea:

👉 MongoDB = read optimized
👉 Cassandra = write optimized