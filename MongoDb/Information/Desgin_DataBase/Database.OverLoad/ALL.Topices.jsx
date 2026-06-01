Database Overload
│
├── GET (Read Optimization)
│   ├── Cache
│   ├── Query Optimization
│   ├── Pagination
│   └── Indexing
│
└── POST (Write Optimization)
    ├── Validation
    ├── Bloom Filter
    ├── Batching
    └── Kafka

    Database Overload
│
├── Read Scaling
│   ├── Cache
│   ├── Query Optimization
│   ├── Pagination
│   ├── Indexing
│   ├── Read Replicas
│   ├── CDN
│   └── Search Engine
│
└── Write Scaling
    ├── Validation
    ├── Bloom Filter
    ├── Batching
    ├── Kafka
    ├── Rate Limiting
    ├── Load Shedding
    ├── Connection Pooling
    ├── Sharding
    ├── Outbox Pattern
    └── Idempotency



    For a Backend Developer interview, your current list is already strong.

Your Read Overload Section
GET
├── Cache
├── Query Optimization
├── Pagination
└── Indexing
Your Write Overload Section
POST
├── Validation
├── Bloom Filter
├── Batching
└── Kafka

This covers most common solutions.

If you want Production/Senior-Level coverage, add:
Read Side
GET
├── Cache
├── Query Optimization
├── Pagination
├── Indexing
├── Read Replicas
├── CDN
├── Materialized Views
└── Search Engine (Elasticsearch/OpenSearch)
Why?

Read Replicas

Primary
  ↑ Write

Secondary 1
Secondary 2
Secondary 3

Scale reads without affecting writes.

CDN

User
 ↓
CDN
 ↓
Server

Used for images, videos, static content.

Materialized Views

Orders
 ↓
Pre-computed Report

Avoid expensive aggregations repeatedly.

Search Engine

MongoDB
 ↓
Elasticsearch

For fast text search and filtering.

Write Side
POST
├── Validation
├── Bloom Filter
├── Batching
├── Kafka
├── Rate Limiting
├── Load Shedding
├── Connection Pooling
├── Sharding
├── Outbox Pattern
└── Idempotency
Why?

Rate Limiting

100 req/sec allowed
1000 req/sec incoming

Protects DB.

Load Shedding

Server overloaded
 ↓
Drop low-priority requests

Keeps system alive.

Connection Pooling

App
 ↓
Pool (50 connections)
 ↓
Database

Prevents connection exhaustion.

Sharding

Shard1
Shard2
Shard3

Scales write throughput.

Outbox Pattern

DB Transaction
 ↓
Outbox
 ↓
Kafka

Prevents data-loss between DB and Kafka.

Idempotency

Payment Request
Retry
Retry
Retry

Still processed once.

Final Recommendation

For a backend interview folder:

Database Overload
│
├── Read Scaling
│   ├── Cache
│   ├── Query Optimization
│   ├── Pagination
│   ├── Indexing
│   ├── Read Replicas
│   ├── CDN
│   └── Search Engine
│
└── Write Scaling
    ├── Validation
    ├── Bloom Filter
    ├── Batching
    ├── Kafka
    ├── Rate Limiting
    ├── Load Shedding
    ├── Connection Pooling
    ├── Sharding
    ├── Outbox Pattern
    └── Idempotency