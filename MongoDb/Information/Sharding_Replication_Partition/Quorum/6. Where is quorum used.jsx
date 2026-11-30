6. Where is quorum used?
- Apache Cassandra: Uses configurable consistency levels, such as QUORUM, for reads and writes.
- Dynamo-style distributed databases: Use replica quorums and version reconciliation.
- Distributed coordination systems: Use quorum-based protocols to agree on state or leadership.
- MongoDB: Uses replica-set elections and write concerns such as majority. This is related to quorum concepts, but MongoDB's replication and read semantics are not identical to a generic \(R/W/N\) system.
7. Interview answer
"Quorum Read and Quorum Write are techniques used in distributed databases to determine how many replicas must respond to a read or acknowledge a write. In a system with three replicas, a quorum of two can tolerate one unavailable replica. When read and write quorums overlap, the system can improve consistency, depending on its replication and version-resolution rules."

Remember: Quorum is about how many replicas must participate—not about storing multiple copies of the same data in one database.