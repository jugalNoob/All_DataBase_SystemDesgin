Why Use Redis Cluster?
1. More Memory

Single Redis:

16 GB RAM

Cluster:

Node A = 16GB
Node B = 16GB
Node C = 16GB

Total = 48GB
2. More Throughput

Single Node:

100K Requests/sec

Cluster:

Node A = 100K
Node B = 100K
Node C = 100K

≈ 300K Requests/sec
3. High Availability

If Node A fails:

Master A ❌

Replica becomes master.

Replica A
    │
    ▼
New Master

System continues running.