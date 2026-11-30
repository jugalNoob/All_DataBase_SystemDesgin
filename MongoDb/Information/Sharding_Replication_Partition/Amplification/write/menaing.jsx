Write Amplification — Simple Explanation
Write amplification means one logical write from your application causes multiple physical writes inside a database or storage system.

You send one update, but the database may need to perform several internal write operations to store it safely and efficiently.

Let's understand this using your Node.js, MongoDB, and Redis backend knowledge.