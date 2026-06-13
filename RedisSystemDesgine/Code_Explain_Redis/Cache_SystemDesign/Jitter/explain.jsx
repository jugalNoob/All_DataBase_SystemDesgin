| Feature  | Retry Jitter        | Cache Jitter           |
| -------- | ------------------- | ---------------------- |
| Purpose  | Prevent retry storm | Prevent cache stampede |
| Growth   | Exponential         | Small random variation |
| Based on | Attempt count       | TTL base value         |
| Example  | 500ms → 1s → 2s     | 60s → 63s → 71s        |
