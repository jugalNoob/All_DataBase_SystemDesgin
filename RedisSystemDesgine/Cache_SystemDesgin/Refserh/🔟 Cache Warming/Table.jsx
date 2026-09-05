| Topic                  | When?                    | Simple meaning                            |
| ---------------------- | ------------------------ | ----------------------------------------- |
| **Background Refresh** | Before/around expiration | Refresh cache silently in background      |
| **SWR**                | After data becomes stale | Return stale data + refresh in background |
| **Cache Prewarming**   | Before expected traffic  | Fill cache before users need it           |
| **Cache Warming**      | General                  | Intentionally populate/refresh cache      |
| **Startup Warming**    | Server startup           | Populate cache when server starts         |
| **Scheduled Warming**  | Fixed schedule           | Cron/worker periodically refreshes cache  |
| **Predictive Warming** | Before predicted demand  | Predict traffic and populate cache        |
| **Lazy Warming**       | After cache miss         | User request causes DB → cache population |
