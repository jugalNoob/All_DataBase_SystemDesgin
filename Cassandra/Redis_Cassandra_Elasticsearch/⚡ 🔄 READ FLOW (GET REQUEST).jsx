⚡ 🔄 READ FLOW (GET REQUEST)
Client
  │
  ▼
API
  │
  ▼
Redis (Cache)
  │
  ├── HIT ✅ → Return response ⚡
  │
  └── MISS ❌
        │
        ▼
   Elasticsearch (Search Query)
        │
        ▼
   (Optional) Cassandra (fallback / full data)
        │
        ▼
   Store in Redis (TTL)
        │
        ▼
     Client Response