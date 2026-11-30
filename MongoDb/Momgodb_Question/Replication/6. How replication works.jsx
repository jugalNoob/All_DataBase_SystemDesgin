6. How replication works
Primary — elected member

Accepts writes

Replication through the MongoDB oplog
Secondary 1

Replicates changes

Secondary 2

Replicates changes



- Primary: handles normal writes.
- Secondary: copies changes from the primary's operation log.
- Automatic election: if the primary fails, the remaining eligible members can elect a new primary.
This is a development setup without authentication. For production, configure internal authentication, TLS, and appropriate network access controls before exposing the database.