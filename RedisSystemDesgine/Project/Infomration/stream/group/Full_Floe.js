                       REST API
                          |
                          v
                       XADD
                          |
                          v
                ┌──────────────────┐
                │   user-stream    │
                └────────┬─────────┘
                         |
                         v
                 signup-group
                         |
             ┌───────────┴───────────┐
             |                       |
             v                       v
         worker-1                 worker-2
             |                       |
             v                       v
        Processing               Processing
             |                       |
       ┌─────┴─────┐           ┌─────┴─────┐
       |           |           |           |
    success      failure    success      failure
       |           |           |           |
       v           v           v           v
     XACK       PENDING       XACK       PENDING
                   |
                   v
                RETRY
                   |
          ┌────────┴────────┐
          |                 |
       success           failure
          |                 |
        XACK            retry count
                            |
                         > MAX
                            |
                            v
                           DLQ
                  user-stream-dlq