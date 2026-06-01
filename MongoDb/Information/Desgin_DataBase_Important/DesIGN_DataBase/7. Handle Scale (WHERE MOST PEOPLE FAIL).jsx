7. Handle Scale (WHERE MOST PEOPLE FAIL)

Now real backend thinking starts.

Problem:
1M users → 100M posts

Single database is not enough.

Solutions:
1. Sharding

Split data:

Shard 1 → Users A–M
Shard 2 → Users N–Z

Used in:

MongoDB
2. Partitioning

Split by time or region:

Posts_2025
Posts_2026
3. Replication
Primary → Write
Replica → Read

Used in:

PostgreSQL
MySQL