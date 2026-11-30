3. What is Quorum Read?
A Quorum Read means the database reads from the required number of replicas to determine which value to return.

Suppose the replicas contain different versions because replication is delayed.
Node A
₹500
Version 2

Node B
₹500
Version 2

Node C
₹1,000
Version 1


A read from multiple replicas can help the system identify newer data if the database supports version comparison and reconciliation.

With a read quorum of 2, the system may query two replicas and use version metadata to determine the latest value.

Important: A quorum read does not simply mean taking a majority vote on the values. Databases may use timestamps, version numbers, conflict-resolution rules, or read repair. The exact behavior depends on the database.
4. The important formula: R + W > N
In many replicated databases, the read and write quorum sizes can be configured separately.
\[
R+W>N
\]

Where:
- \(R\) = number of replicas consulted for a read
- \(W\) = number of replicas required to acknowledge a write
- \(N\) = total replicas
For example:
Setting	Value
Total replicas \(N\)	3
Read quorum \(R\)	2
Write quorum \(W\)	2
\(R+W\)	4
Requirement \(R+W>N\)	4 > 3 ✓

Because the read quorum and write quorum overlap in at least one replica, the read can intersect with a replica that acknowledged the latest write. With appropriate versioning and consistency guarantees, this helps provide read-after-write consistency.

It is not, by itself, a universal guarantee of linearizable reads or writes. That depends on the database's protocol and configuration.
5. What happens if a server goes down?
With 3 replicas and quorum 2:
Available replicas	Can a quorum operation proceed?
A, B, C	Yes
A, B	Yes, if both respond
A only	No, if quorum 2 is required
None	No

This is useful because the database can continue operating when one replica fails, provided the required quorum remains available.