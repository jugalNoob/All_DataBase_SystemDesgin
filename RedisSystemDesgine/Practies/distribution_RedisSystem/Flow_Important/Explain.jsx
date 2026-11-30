                         USERS
                           |
                           v
                    ┌─────────────┐
                    │ CDN / LB    │
                    └──────┬──────┘
                           |
              ┌────────────┼────────────┐
              |            |            |
              v            v            v
           API-1        API-2        API-3
              |            |            |
              └────────────┼────────────┘
                           |
                           v
                  ┌─────────────────┐
                  │ Redis Cluster    │
                  └────────┬────────┘
                           |
          ┌────────────────┼────────────────┐
          |                |                |
          v                v                v
       Primary A        Primary B        Primary C
          |                |                |
          v                v                v
       Replica A        Replica B        Replica C
          |                |                |
          └────────────────┼────────────────┘
                           |
                           v
                       MongoDB