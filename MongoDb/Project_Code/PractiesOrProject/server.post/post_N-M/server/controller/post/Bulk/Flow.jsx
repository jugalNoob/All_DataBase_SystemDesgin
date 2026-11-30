bulkWrite([
    ┌─────────────────────────┐
    │ Operation 1             │
    │ insertOne               │
    │                         │
    │ name: jugal             │
    │ email: jugal@gmail.com  │
    └─────────────────────────┘

    ┌─────────────────────────┐
    │ Operation 2             │
    │ updateOne               │
    │                         │
    │ find: name = jugal      │
    │ set: email              │
    │       jugal@gmail.com   │
    └─────────────────────────┘
])




POST
       │
       ▼
insertOne
       │
       ▼
{
  name: "jugal",
  email: "old@gmail.com"
}
       │
       ▼
updateOne
       │
       ▼
{
  name: "jugal",
  email: "new@gmail.com"
}

// ------------->> 

POST /api/createOrder
        │
        ▼
Express Router
        │
        ▼
createOrder()
        │
        ▼
bulkWrite()
        │
        ├── insertOne
        │     ↓
        │   old@gmail.com
        │
        └── updateOne
              ↓
            new@gmail.com

            