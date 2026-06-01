| Technique                | How It Works                         | Best For              |
| ------------------------ | ------------------------------------ | --------------------- |
| TTL                      | Auto expire after time               | News, Feed, Analytics |
| Event-Based              | Delete cache when DB changes         | User, Product, Order  |
| Distributed Invalidation | Clear cache on all servers           | Microservices         |
| Outbox + Invalidation    | Reliable invalidation through events | Banking, Payments     |
| Tag-Based                | Delete related cache together        | E-commerce, CMS       |
