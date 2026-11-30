                    HIGH TRAFFIC
                         |
                         v
                   Load Balancer
                         |
              ┌──────────┼──────────┐
              |          |          |
             API        API        API
              \          |          /
               \         |         /
                └── Redis Cluster ─┘
                    /    |    \
                   /     |     \
                  v      v      v
              Primary Primary Primary
                 |       |       |
                 v       v       v
              Replica Replica Replica