4. Replication Lag

Replication lag means:

Secondary nodes are behind the primary.

Primary writes immediately.

Secondary copies data later.



Example

Primary:

Order #100 saved at 10:00:01

Secondary receives:

10:00:05

Lag = 4 seconds


::::::::::::::::----:::::

Why Lag Happens?


Slow network
Heavy writes
Large transactions
Disk slow
CPU overload



Problems Caused by Replication Lag

1. Stale Reads

User reads old data from secondary.

Example:

Payment completed

But dashboard still shows pending



2. Failover Data Loss Risk

If primary crashes before secondaries catch up:

Some latest writes may disappear.




::::::---:::::

Important in Production

Large companies monitor:

replication lag
oplog delay
sync status

continuously.



MongoDB Internal Replication Flow

MongoDB uses:

oplog (operations log)

Primary stores operations in oplog.

Secondaries continuously pull oplog entries.




Flow


Client Write
    ↓
Primary
    ↓
Oplog
    ↓
Secondaries copy oplog

