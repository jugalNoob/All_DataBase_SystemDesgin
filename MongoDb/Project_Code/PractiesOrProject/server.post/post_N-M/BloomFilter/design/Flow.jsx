                   CLIENT
                      │
                      ▼
                 POST /login
                      │
                      ▼
                Express API
                      │
                      ▼
                Bloom Filter
                 /         \
              false         true
                │             │
                ▼             ▼
             STOP          MongoDB
                              │
                         findOne(email)
                              │
                       ┌──────┴──────┐
                       │             │
                     found        not found
                       │             │
                       ▼             ▼
                    Login       False Positive