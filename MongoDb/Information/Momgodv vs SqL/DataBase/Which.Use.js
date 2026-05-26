| Project Type      | PostgreSQL Stores       | MongoDB Stores                 |
| ----------------- | ----------------------- | ------------------------------ |
| E-commerce        | users, payments, orders | product catalog, reviews, logs |
| Chat app          | users, subscriptions    | chat messages, reactions       |
| Social media      | users, followers        | posts, comments, feeds         |
| Food delivery     | orders, payments        | live tracking events           |
| Ride sharing      | drivers, billing        | GPS/location streams           |
| AI SaaS           | billing, accounts       | AI conversations, embeddings   |
| Video platform    | subscriptions           | watch history, analytics       |
| Learning platform | students, payments      | activity logs, notes           |




AI System Example

Since you are learning scalable AI systems:



| Component         | Database   |
| ----------------- | ---------- |
| User accounts     | PostgreSQL |
| Billing           | PostgreSQL |
| AI chat history   | MongoDB    |
| Vector embeddings | Vector DB  |
| Cache             | Redis      |
| Streaming events  | Kafka      |




| Component         | Database   |
| ----------------- | ---------- |
| User accounts     | PostgreSQL |
| Billing           | PostgreSQL |
| AI chat history   | MongoDB    |
| Vector embeddings | Vector DB  |
| Cache             | Redis      |
| Streaming events  | Kafka      |




Frontend
    ↓
Node.js API
    ↓
────────────────────
| PostgreSQL       |
| users            |
| subscriptions    |
| payments         |
────────────────────

────────────────────
| MongoDB          |
| chat messages    |
| media metadata   |
| reactions        |
────────────────────

────────────────────
| Redis            |
| online users     |
| cache            |
────────────────────

────────────────────
| Kafka            |
| message events   |
────────────────────