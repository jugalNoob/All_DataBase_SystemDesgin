1. Types of database storage structures









1. Relational database (SQL)
Data is stored in tables, rows, and columns.
Examples: PostgreSQL, MySQL.
users
id | name  | age
1  | Jugal | 22
2  | Anku  | 20


Best for structured data, relationships, joins, and transactions.












2. Document database
Stores JSON-like documents inside collections.
Example: MongoDB.
{
  "name": "Jugal",
  "age": 22,
  "skills": ["Node.js", "Redis"]
}


Best for flexible data structures and application APIs.












3. Key-value database
Stores a value associated with a key.
Example: Redis.
user:1 -> {"name":"Jugal"}
session:abc -> "active"


Best for caching, sessions, counters, and fast lookups.












4. Wide-column database
Organizes data into row keys and flexible columns, often grouped into column families.
Example: Apache Cassandra.
Best for distributed, high-volume workloads.












5. Graph database
Stores nodes and relationships.
Example: Neo4j.
Jugal --KNOWS--> Anku
Jugal --USES--> Redis


Best for social networks, dependency maps, and relationship-heavy queries.












6. Time-series database
Stores measurements associated with timestamps.
Examples: InfluxDB and TimescaleDB.
Best for monitoring, sensor data, metrics, and event history.