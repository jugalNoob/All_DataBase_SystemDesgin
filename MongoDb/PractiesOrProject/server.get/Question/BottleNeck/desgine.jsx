          ┌──────────────┐
          │  Client App  │
          └─────┬────────┘
                │ HTTP Requests
                ▼
         ┌──────────────┐
         │   Nginx / LB │
         └─────┬────────┘
                │ Load Balancing
                ▼
     ┌────────────────────┐
     │ Node.js App Server  │
     │  (Express / Nest)  │
     └─────┬─────────────┘
         Handles Requests, runs JS
         │
         ▼
 ┌─────────────────────┐
 │ MongoDB / Atlas     │
 │  (Replica Sets /    │
 │   Sharded Cluster)  │
 └─────────┬───────────┘
           │ Reads / Writes
           ▼
       ┌────────┐
       │ Disk / │
       │ RAM    │
       └────────┘
