                         CLIENT
                           │
                           │
                    GET /users?page=1&limit=10
                           │
                           ▼
                  ┌─────────────────┐
                  │ Express Route   │
                  │ /users          │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │ Controller      │
                  │ getuser()       │
                  └────────┬────────┘
                           │
                           ▼
                 ┌───────────────────┐
                 │ Validate Query    │
                 │ page / limit      │
                 │ filters           │
                 └────────┬──────────┘
                          │
                          ▼
                 ┌───────────────────┐
                 │ Build Mongo Query │
                 │ test_quary(req)   │
                 └────────┬──────────┘
                          │
                          ▼
                 ┌───────────────────┐
                 │ Pagination        │
                 │ page + limit      │
                 │ offset            │
                 └────────┬──────────┘
                          │
                          ▼
                 ┌───────────────────┐
                 │ Create Cache Key  │
                 │ users:query-hash  │
                 └────────┬──────────┘
                          │
                          ▼
                 ┌───────────────────┐
                 │ L1 NodeCache      │
                 │ In-Memory Cache    │
                 └────────┬──────────┘
                          │
                    ┌─────┴─────┐
                    │           │
                   HIT         MISS
                    │           │
                    │           ▼
                    │   ┌─────────────────┐
                    │   │ L2 Redis Cache  │
                    │   └────────┬────────┘
                    │            │
                    │       ┌────┴────┐
                    │       │         │
                    │      HIT       MISS
                    │       │         │
                    │       │         ▼
                    │       │   ┌──────────────┐
                    │       │   │ Redis Lock   │
                    │       │   │ SET NX EX    │
                    │       │   └──────┬───────┘
                    │       │          │
                    │       │     ┌────┴─────┐
                    │       │     │          │
                    │       │   LOCK       NO LOCK
                    │       │     │          │
                    │       │     ▼          ▼
                    │       │  MongoDB    sleep(100ms)
                    │       │     │          │
                    │       │     ▼          ▼
                    │       │  Get Users   Check Redis
                    │       │     │          │
                    │       │     ▼       Cache HIT
                    │       │  Pagination     │
                    │       │     │           │
                    │       │     ▼           │
                    │       │  Redis SET      │
                    │       │     │           │
                    │       │     ▼           │
                    │       │  Release Lock   │
                    │       │     │           │
                    └───────┴─────┴───────────┘
                            │
                            ▼
                  ┌───────────────────┐
                  │ responseData      │
                  │                   │
                  │ {                 │
                  │   userfind,       │
                  │   offset          │
                  │ }                 │
                  └────────┬──────────┘
                           │
                           ▼
                  ┌───────────────────┐
                  │ Generate ETag     │
                  │ SHA-256(response) │
                  └────────┬──────────┘
                           │
                           ▼
                 Client sends previous
                       If-None-Match
                           │
                    ┌──────┴──────┐
                    │             │
                  SAME         DIFFERENT
                    │             │
                    ▼             ▼
                 HTTP 304       HTTP 200
                 No body        JSON + ETag
                    │             │
                    └──────┬──────┘
                           ▼
                         CLIENT