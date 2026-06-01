2. Replica Promotion

Replica promotion means:

A secondary node gets promoted to primary during failover.

How Promotion Works

MongoDB chooses the best secondary based on:

Most up-to-date data
Highest priority
Lowest replication lag
Healthy node
Example
Node A = Primary
Node B = Secondary
Node C = Secondary

If Node A dies:

Node B promoted to Primary

This is replica promotion.

Important Configuration
priority: 2

Higher priority node becomes primary first.

Example:

members: [
 { _id: 0, host: "db1", priority: 3 },
 { _id: 1, host: "db2", priority: 2 },
 { _id: 2, host: "db3", priority: 1 }
]

db1 preferred as primary.