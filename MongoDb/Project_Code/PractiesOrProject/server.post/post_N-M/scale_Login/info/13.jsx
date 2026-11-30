13. Scaling from 10K → 1M users

Don't immediately add everything.

Stage 1 — 10K users

Node.js
   ↓
MongoDB

Add:

Validation

Index

Password hashing

Rate limiting

Stage 2 — 50K–100K


Load Balancer
      ↓
Node × 2-5
      ↓
Redis
      ↓
MongoDB

Add:

Redis sessions

Redis rate limiting

connection pooling


Stage 3 — 100K–500K
                 Load Balancer
                      ↓
             Node.js × many
                      ↓
                   Redis
                      ↓
                MongoDB
               /        \
         Primary      Secondary

Add:

replication


monitoring

Bloom Filter if justified

Kafka for async events


Stage 4 — 500K–1M+



Now consider:

                 CDN / Edge
                     ↓
                Load Balancer
                     ↓
             API Gateway
                     ↓
          ┌──────────┼──────────┐
          ↓          ↓          ↓
       Auth-1      Auth-2     Auth-3
          │          │          │
          └──────────┼──────────┘
                     ↓
              Redis Cluster
                     ↓
             MongoDB Cluster
              /     |      \
        Primary   Secondary  Secondary
                     ↓
                   Kafka

At this scale, you start thinking seriously about:

Redis Cluster

MongoDB sharding

connection-pool limits

load balancing

backpressure

circuit breakers

bulkheads

observability

distributed rate limiting

session strategy

cache invalidation

failure recovery

Most important correction to your order

I would prioritize it as:

1. Input validation
2. Rate limiting
3. MongoDB email index
4. Password hashing / verification
5. Redis session/cache
6. Horizontal Node.js scaling
7. MongoDB replication
8. Kafka async events
9. Bloom Filter optimization
10. Sharding / Redis Cluster at very high scale

Bloom Filter is not your first scaling tool. It is an optimization for reducing unnecessary database lookups. For a normal login system, validation + rate limiting + indexed lookup + horizontal API scaling + Redis will usually give you much more benefit.