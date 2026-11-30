Quorum Read and Quorum Write
Quorum means a minimum number of servers that must agree or respond before a distributed database considers an operation successful.

Imagine your database stores the same data on 3 servers. If one server goes down, you may still be able to read or write data using the other servers.

Quorum helps decide how many servers must participate in a read or write.
1. Simple example
Suppose your application stores a user's balance on three database replicas:
Node A
₹1,000

Replicated data

Node B
₹1,000


Node C
₹1,000



Three replicas hold the same logical record.

Let's say the system requires responses from 2 out of 3 replicas. That is a quorum of 2.
\[
Q=\left\lfloor\frac{N}{2}\right\rfloor+1
\]

- \(N\) = number of replicas
- \(Q\) = majority quorum
For 3 replicas, \(Q=2\).
2. What is Quorum Write?
A Quorum Write means a write is considered successful after the required number of replicas acknowledge it.

Suppose you update the balance to ₹500.
Application
    |
    | Write balance = ₹500
    v
+---------+  +---------+  +---------+
| Node A  |  | Node B  |  | Node C  |
|  ₹500   |  |  ₹500   |  | ₹1000   |
| ACK ✓   |  | ACK ✓   |  | No ACK  |
+---------+  +---------+  +---------+
       \          /
        \        /
        2 ACKs received
              |
              v
      WRITE SUCCESS


If the write quorum is 2, the application can receive success after two replicas acknowledge the write.

The third replica may catch up later, depending on the database's replication mechanism.