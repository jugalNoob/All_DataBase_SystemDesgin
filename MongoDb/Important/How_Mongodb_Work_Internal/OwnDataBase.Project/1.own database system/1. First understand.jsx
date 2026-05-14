🧠 1. First understand: what you are building

A real database is NOT just CRUD.

It is 5 systems combined:

1. Storage Engine (disk)
2. Indexing Engine (B-tree / LSM tree)
3. Query Engine (SQL-like or API queries)
4. Transaction Engine (ACID)
5. Distributed System (replication/sharding)


👉 Even MongoDB / PostgreSQL are just combinations of these.