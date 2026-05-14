Client
   ↓
Node.js API
   ↓
Circuit Breaker (Opossum)
   ↓
Retry Layer (Jitter Backoff)
   ↓
MongoDB



| Problem           | Your Solution   |
| ----------------- | --------------- |
| DB timeout        | Circuit breaker |
| Temporary failure | Retry           |
| DB crash          | Fallback        |
| High load         | Circuit open    |



    ┌──────────────┐
                │   Client     │
                └──────┬───────┘
                       ↓
                ┌──────────────┐
                │   API Layer  │
                └──────┬───────┘
                       ↓
         ┌──────────────────────────┐
         │  Circuit Breaker         │
         │ (Failure Protection)     │
         └──────┬─────────┬────────┘
                │         │
         CLOSED │         │ OPEN
                ↓         ↓
      ┌────────────────┐   ┌───────────────┐
      │ Retry Layer    │   │   Fallback     │
      │ (Jitter Backoff)│  │  (Safe Response)│
      └──────┬─────────┘   └───────────────┘
             ↓
     ┌──────────────────┐
     │ MongoDB Query    │
     │ (find + skip)    │
     └────────┬─────────┘
              ↓
        ┌──────────────┐
        │  Database     │
        └──────────────┘