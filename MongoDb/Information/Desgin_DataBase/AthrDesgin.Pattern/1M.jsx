1M Users Backend + Database Architecture

This is a realistic scalable architecture used in systems similar to:

Instagram
Netflix
Uber
Amazon
High Level Goal

System should handle:


| Component          | Scale            |
| ------------------ | ---------------- |
| Users              | 1 Million        |
| Requests           | 50k–100k req/min |
| Database Reads     | Massive          |
| Database Writes    | Heavy            |
| Concurrent Users   | Thousands        |
| Fault Tolerance    | YES              |
| Horizontal Scaling | YES              |


FULL ASCII ARCHITECTURE
                              ┌─────────────────────┐
                              │      USERS          │
                              │  Mobile / Web App   │
                              └──────────┬──────────┘
                                         │
                                         ▼
                         ┌──────────────────────────┐
                         │       LOAD BALANCER      │
                         │   Nginx / AWS ALB        │
                         └──────────┬───────────────┘
                                    │
               ┌────────────────────┼────────────────────┐
               │                    │                    │
               ▼                    ▼                    ▼

      ┌────────────────┐  ┌────────────────┐  ┌────────────────┐
      │ NODE API #1    │  │ NODE API #2    │  │ NODE API #3    │
      │ Cluster Mode   │  │ Cluster Mode   │  │ Cluster Mode   │
      └──────┬─────────┘  └──────┬─────────┘  └──────┬─────────┘
             │                   │                   │
             └──────────┬────────┴──────────┬────────┘
                        │                   │
                        ▼                   ▼

          ┌──────────────────────┐   ┌────────────────────┐
          │      REDIS CACHE     │   │   RATE LIMITER     │
          │ Sessions / Hot Data  │   │ Redis Token Bucket │
          └──────────┬───────────┘   └────────────────────┘
                     │
                     ▼

             ┌──────────────────────┐
             │      KAFKA           │
             │ Event Streaming      │
             └───────┬──────────────┘
                     │
      ┌──────────────┼─────────────────────┐
      │              │                     │
      ▼              ▼                     ▼

┌─────────────┐ ┌─────────────┐ ┌────────────────┐
│ Notification│ │ Analytics   │ │ Background Job │
│ Consumer    │ │ Consumer    │ │ Consumer       │
└─────────────┘ └─────────────┘ └────────────────┘


========================================================
                 DATABASE LAYER
========================================================

                     WRITE FLOW
                         │
                         ▼

              ┌─────────────────────┐
              │ Mongo PRIMARY NODE  │
              │    WRITE ONLY       │
              └─────────┬───────────┘
                        │
        ┌───────────────┼────────────────┐
        │               │                │
        ▼               ▼                ▼

┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ SECONDARY #1 │ │ SECONDARY #2 │ │ SECONDARY #3 │
│ READ REPLICA │ │ READ REPLICA │ │ READ REPLICA │
└──────┬───────┘ └──────┬───────┘ └──────┬───────┘
       │                │                │
       └────────┬───────┴────────┬───────┘
                │                │
                ▼                ▼

      ┌──────────────────────────────┐
      │ READ HEAVY APIs              │
      │ Feed / Search / Timeline     │
      └──────────────────────────────┘


========================================================
                 SHARDING LAYER
========================================================

          ┌──────────────────────────────┐
          │        MONGOS ROUTER         │
          └─────────────┬────────────────┘
                        │
        ┌───────────────┼─────────────────┐
        │               │                 │
        ▼               ▼                 ▼

   ┌──────────┐    ┌──────────┐     ┌──────────┐
   │ SHARD 1  │    │ SHARD 2  │     │ SHARD 3  │
   │ Users A  │    │ Users B  │     │ Users C  │
   └──────────┘    └──────────┘     └──────────┘


========================================================
              OBSERVABILITY LAYER
========================================================

      ┌──────────────────────────────────┐
      │  Prometheus + Grafana            │
      │  Logs + Metrics + Alerts         │
      └──────────────────────────────────┘
Request Flow
User Login
User
  ↓
Load Balancer
  ↓
Node.js API
  ↓
Redis Session Check
  ↓
MongoDB Primary
  ↓
Response
Feed Read Flow
User opens feed
     ↓
API Server
     ↓
Redis Cache
     ↓ (cache miss)
Mongo Secondary Replica
     ↓
Cache Result
     ↓
Return Response
Why Redis Here?

Redis handles:

hot data
sessions
API cache
rate limiting
temporary tokens

Without Redis:

MongoDB overload happens quickly
Why Kafka?

Kafka handles async heavy tasks:

User posts content
     ↓
API returns quickly
     ↓
Kafka event created
     ↓
Consumers process:
   - notifications
   - analytics
   - emails
   - recommendations

This prevents API slowdown.

Why Replication?

Replication gives:

Benefit	Meaning
High Availability	DB survives failure
Read Scaling	Reads distributed
Failover	Secondary becomes primary
Backup Safety	Data redundancy
Why Sharding?

At 1M users:

ONE database server becomes bottleneck.

Sharding splits data:

Users 1-300k    → Shard 1
Users 300k-600k → Shard 2
Users 600k-1M   → Shard 3

Now load distributes across servers.

Real Bottlenecks
1️⃣ Database Overload

Solution:

Redis cache
indexing
pagination
batching
replicas
2️⃣ Hot Shard Problem

Bad shard key:

country = INDIA

One shard gets huge traffic.

Better shard key:

hashed(userId)
3️⃣ Replication Lag

Secondary replicas may be delayed.

Danger:

User updates profile
↓
Read from secondary
↓
Old data returned

Solution:

strong consistency for critical reads
majority write concern
4️⃣ Cache Stampede

Many users miss cache simultaneously.

Solution:

distributed locking
stale cache strategy
TTL randomization
Important Database Concepts Used
Concept	Why Used
Replication	High availability
Sharding	Horizontal scaling
Redis	Fast reads
Kafka	Async processing
Indexing	Query optimization
Pagination	Reduce DB load
Idempotency	Prevent duplicate writes
Outbox Pattern	Reliable events
Read Replica	Read scaling
Real Interview Question
"How would you scale MongoDB for 1M users?"

Answer flow:

1. Add indexes
2. Add Redis cache
3. Add pagination
4. Add replication
5. Move reads to replicas
6. Add Kafka for async tasks
7. Add sharding
8. Add monitoring
9. Add rate limiting
10. Add idempotency
Senior-Level Thinking

At high scale:

databases fail
replicas lag
caches become inconsistent
queues grow
shards become hot
elections happen
retries create duplicates

Real backend engineering is:

handling failures
designing recovery
reducing bottlenecks
maintaining consistency

Not just CRUD APIs.