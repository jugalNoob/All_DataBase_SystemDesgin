Frontend
   ↓
Node.js API
   ↓
 ┌───────────────┐
 │ PostgreSQL    │ → payments/orders/users
 └───────────────┘

 ┌───────────────┐
 │ MongoDB       │ → logs/chat/flexible data
 └───────────────┘

 ┌───────────────┐
 │ Redis         │ → cache/sessions
 └───────────────┘

 ┌───────────────┐
 │ Kafka         │ → events/queues
 └───────────────┘