🧠 FINAL MASTER MODEL (VERY IMPORTANT)

MongoDB internally is:

           Query Engine
                ↓
        Aggregation Pipeline
                ↓
         Query Planner
                ↓
        Storage Engine (WiredTiger)
                ↓
         B+ Trees + Pages
                ↓
         Disk (.wt files)
                ↓
      Replication (Oplog)
                ↓
      Sharding (Mongos router)

🚀 If you master this, you can answer:

✔ How MongoDB stores data physically
✔ How indexes split/merge internally
✔ Why oplog exists and how replication works
✔ Difference between MongoDB and Cassandra
✔ How Instagram uses MongoDB at scale
✔ Full FAANG system design with MongoDB