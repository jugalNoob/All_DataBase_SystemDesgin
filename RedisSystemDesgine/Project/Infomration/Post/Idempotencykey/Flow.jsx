                    POST /post
                       │
                       ▼
              Read Idempotency-Key
                       │
                       ▼
              Redis SET ... NX
                 /           \
              OK              NULL
               │                │
               ▼                ▼
         First request     Key already exists
               │                │
               ▼                ▼
          PROCESSING         Redis GET
               │             /          \
               │       PROCESSING      COMPLETE
               │          │                │
               │          ▼                ▼
               │         409          Return old response
               │
               ▼
          Create User
               │
               ▼
       Save COMPLETE response
               │
               ▼
          Return 201