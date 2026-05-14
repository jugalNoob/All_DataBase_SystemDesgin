🔴 Level 4 – Distributed Systems


❓ What is Distributed Lock in Redis?

Prevents multiple servers from

 updating same resource

Example:

Prevent double payment


❓ What is Redlock?

Algorithm for distributed locking 

across multiple Redis nodes

Use when:

High consistency needed

Avoid when:

Low latency system (can be overkill)

❓ Difference: Lock vs Redlock

| Feature     | Lock         | Redlock        |
| ----------- | ------------ | -------------- |
| Scope       | Single Redis | Multiple Redis |
| Reliability | Low          | High           |
| Complexity  | Simple       | Complex        |


❓ What is In-flight Deduplication?

Multiple requests → only ONE DB call

Others wait

Used in:

API layer
GraphQL