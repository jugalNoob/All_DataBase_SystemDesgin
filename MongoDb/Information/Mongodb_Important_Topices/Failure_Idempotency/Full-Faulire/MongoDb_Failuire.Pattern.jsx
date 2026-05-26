📊 Failure Handling Patterns Table

| Pattern                     | Purpose                      | When to Use                   | Example              | Benefit                        |
| --------------------------- | ---------------------------- | ----------------------------- | -------------------- | ------------------------------ |
| **Timeout ⏱️**              | Stop waiting after a limit   | Slow API / DB                 | API timeout = 2s     | Prevents blocking              |
| **Retry 🔁**                | Try request again            | Temporary failure             | Retry 3 times        | Improves success rate          |
| **Circuit Breaker ⚡**       | Stop calling failing service | Service down                  | DB down → stop calls | Prevents cascading failure     |
| **Bulkhead 🚢**             | Isolate resources            | High load / failure isolation | Separate DB pool     | One failure doesn’t affect all |
| **Graceful Degradation 🧩** | Return fallback response     | Partial system failure        | Show cached data     | Better user experience         |





📊 Failure Handling Patterns Table

| Pattern                     | Purpose                      | When to Use                   | Example              | Benefit                        |
| --------------------------- | ---------------------------- | ----------------------------- | -------------------- | ------------------------------ |
| **Timeout ⏱️**              | Stop waiting after a limit   | Slow API / DB                 | API timeout = 2s     | Prevents blocking              |
| **Retry 🔁**                | Try request again            | Temporary failure             | Retry 3 times        | Improves success rate          |
| **Circuit Breaker ⚡**       | Stop calling failing service | Service down                  | DB down → stop calls | Prevents cascading failure     |
| **Bulkhead 🚢**             | Isolate resources            | High load / failure isolation | Separate DB pool     | One failure doesn’t affect all |
| **Graceful Degradation 🧩** | Return fallback response     | Partial system failure        | Show cached data     | Better user experience         |




