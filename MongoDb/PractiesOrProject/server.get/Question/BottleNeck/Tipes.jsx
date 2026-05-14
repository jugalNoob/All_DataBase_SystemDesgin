🔹 Tips to Avoid Bottlenecks


Always use indexes for your queries

Single-field for high-cardinality

Compound for common filters

Avoid skip / limit for deep pagination

Use _id cursor pagination

Shard collections if writes grow

Shard key = high cardinality + evenly distributed (e.g., hashed _id)

Monitor continuously

Use db.currentOp(), Atlas metrics, explain("executionStats")

Cache frequent queries

Redis for L1/L2 caching

Avoid hitting DB for repeated search queries