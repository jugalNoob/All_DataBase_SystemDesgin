🧪 5. Redis Cluster Data Flow (REAL SYSTEM DESIGN)
Write flow:
Client
  ↓
Redis Node (hash slot owner)
  ↓
Update memory (dict)
  ↓
Send replication log to replicas
  ↓
(Optional) AOF file append

Read flow:
Client → Node → Hash Table lookup → Response