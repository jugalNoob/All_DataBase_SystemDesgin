🧠 7. Real FAANG-style architecture
          ┌───────────────┐
          │   Clients      │
          └──────┬────────┘
                 │
        ┌────────▼─────────┐
        │ Redis Cluster     │
        │ (16384 slots)     │
        └───┬────┬────┬────┘
            │    │    │
        Node A Node B Node C
            │    │    │
       Replica Replica Replica