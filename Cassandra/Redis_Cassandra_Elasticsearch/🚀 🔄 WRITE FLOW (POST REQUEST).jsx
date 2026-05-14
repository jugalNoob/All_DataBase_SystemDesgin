🚀 🔄 WRITE FLOW (POST REQUEST)
Client
  │
  ▼
API
  │
  ▼
Kafka Producer
  │
  ▼
==========================
      KAFKA TOPIC
==========================
  │          │          │
  ▼          ▼          ▼
Consumer1  Consumer2  Consumer3
  │          │          │
  └───────┬──┴──────────┘
          ▼
   ┌───────────────┐
   │   Cassandra   │  ← Source of Truth
   └───────────────┘
          │
          ▼
   ┌───────────────┐
   │ Elasticsearch │  ← Indexed for Search
   └───────────────┘

🧠 DATA FLOW SUMMARY
WRITE:
API → Kafka → Cassandra → Elasticsearch

READ:
API → Redis → Elasticsearch → Cassandra