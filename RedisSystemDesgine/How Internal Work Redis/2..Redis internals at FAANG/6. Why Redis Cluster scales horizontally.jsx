🧱 6. Why Redis Cluster scales horizontally

Because:

Keys are partitioned by hash slots
Each node owns fixed slot ranges
Adding node = move slots (not full data copy)