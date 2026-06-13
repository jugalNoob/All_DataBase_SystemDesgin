Yes, this is sharding:

Users 1-100M   → DB1
Users 101M-200M → DB2
Users 201M-300M → DB3

Because:

Data is split across multiple database servers
Each server stores only part of the data
The application/router decides which database to use

Example:

User ID = 50
        ↓
       DB1

User ID = 150000000
        ↓
       DB2

User ID = 250000000
        ↓
       DB3

Architecture:

            Application
                  │
                  ▼
             Shard Router
            /     |      \
           ▼      ▼       ▼
         DB1    DB2     DB3
Hash-based Sharding

Instead of ranges, many systems use a hash:

const shard = userId % 3;

Example:

1 % 3 = 1 → DB1
2 % 3 = 2 → DB2
3 % 3 = 0 → DB3
4 % 3 = 1 → DB1

This distributes data more evenly.

Not Sharding

This is partitioning, not sharding:

PostgreSQL Server
│
├── orders_2024
├── orders_2025
└── orders_2026

Everything is still on one database server.

Easy Interview Rule

Ask yourself:

One database server?

✅ Partitioning

Multiple database servers?

✅ Sharding

Examples:

One PostgreSQL server
 ├─ logs_2024
 ├─ logs_2025
 └─ logs_2026

→ Partitioning

PostgreSQL Server 1
PostgreSQL Server 2
PostgreSQL Server 3

→ Sharding

At very large companies like Instagram, Uber, and Netflix, sharding is commonly used when a single database server can no longer handle the amount of data or traffic.