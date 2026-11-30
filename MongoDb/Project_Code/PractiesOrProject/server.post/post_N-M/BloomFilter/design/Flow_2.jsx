                POST /post
                    │
                    ▼
              email received
                    │
                    ▼
            BloomFilter.has()
                    │
          ┌─────────┴─────────┐
          │                   │
        false                true
          │                   │
          ▼                   ▼
   Definitely new       Maybe exists
          │                   │
          │                   ▼
          │             MongoDB.findOne()
          │                   │
          │             ┌─────┴─────┐
          │             │           │
          │           exists      missing
          │             │           │
          │             ▼           ▼
          │           409         insert
          │
          ▼
      MongoDB.insert
          │
          ▼
   BloomFilter.add(email)