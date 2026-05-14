🌍 10. Replication (Master-Slave)
Flow:
Master → streams write commands → Replica

Async replication
eventual consistency
🧩 Simple mental model

Think Redis as:

HashMap in RAM
+ Event Loop (Node.js style)
+ Background persistence workers
+ Network server (like mini OS)

💡 Interview-level summary

Redis internally works by:

Single-threaded event loop
In-memory dictionary (hash table)
Optimized data structures per type
Command-based execution engine
Optional persistence (RDB + AOF)
Async replication system