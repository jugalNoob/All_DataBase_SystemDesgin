                  REDIS CACHE
                      |
          ┌───────────┼───────────┐
          ↓           ↓           ↓
         TTL         LRU         LFU
          |           |           |
       Time based   Recent      Frequency
          |           |           |
       5 minutes    Memory full  Memory full
          |           |           |
          ↓           ↓           ↓
       Expire       Remove       Remove
                    least        least
                    recent       frequent