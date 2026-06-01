3. Leader Election

Leader election is the process where:

Replica set members vote to decide the new primary.

MongoDB uses an election algorithm.


2.

Election Process

When primary dies:

Nodes detect heartbeat missing
Election starts
Secondary nodes vote
Majority wins
Winner becomes primary

:::::::::::::::::--------------:::

Example
3 Nodes Replica Set

A = Primary
B = Secondary
C = Secondary

A crashes.

B and C vote.

If B wins:

B = New Primary

::::::::::---::::::

Majority is VERY Important

MongoDB requires:

majority votes

Example

3 Node Cluster

Need:

2 votes minimum
5 Node Cluster

Need:

3 votes minimum


::-:::

Why Majority?

To avoid:

Split brain problem
Multiple primaries
Data corruption


::::---::::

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



Why Lag Happens?
Slow network
Heavy writes
Large transactions
Disk slow
CPU overload