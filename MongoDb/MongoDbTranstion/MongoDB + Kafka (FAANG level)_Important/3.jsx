🏗️ 3. High-Level Architecture
Client (App / Web)
      |
      v
API Gateway
      |
      v
Payment Service (Node.js)
      |
      v
Kafka (Event Backbone)
      |
      v
Consumer Services
   |       |        |
Wallet  Bank API  Ledger Service
   |
MongoDB Cluster (Sharded + Replica Set)
