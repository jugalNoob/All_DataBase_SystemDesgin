Where Use Redis Lock?

| Use Case         | Why                      |
| ---------------- | ------------------------ |
| Payment          | Prevent duplicate charge |
| Cron Jobs        | Only one server runs     |
| Inventory        | Prevent oversell         |
| Coupons          | Limit usage              |
| Order Processing | Avoid duplicate orders   |


Important Redis Lock Concepts


| Command | Meaning                   |
| ------- | ------------------------- |
| NX      | Set only if not exists    |
| EX      | Expiration time           |
| TTL     | Auto unlock               |
| Redlock | Advanced distributed lock |



