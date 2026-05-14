payment-service/
│
├── src/
│   ├── app.js
│   ├── server.js
│
│   ├── config/
│   │     ├── db.js
│   │     ├── redis.js
│   │     ├── kafka.js
│   │     └── env.js
│
│   ├── modules/
│   │     ├── payment/
│   │     │     ├── payment.controller.js
│   │     │     ├── payment.service.js
│   │     │     ├── payment.repository.js
│   │     │     ├── payment.schema.js
│   │     │     └── payment.routes.js
│   │     │
│   │     ├── wallet/
│   │     │     ├── wallet.service.js
│   │     │     ├── wallet.repository.js
│   │     │     └── wallet.schema.js
│   │     │
│   │     ├── ledger/
│   │     │     ├── ledger.service.js
│   │     │     ├── ledger.repository.js
│   │     │     └── ledger.schema.js
│   │     │
│   │     └── outbox/
│   │           ├── outbox.worker.js
│   │           └── outbox.schema.js
│
│   ├── infrastructure/
│   │     ├── stripe.client.js
│   │     ├── kafka.producer.js
│   │     └── rateLimiter.js
│
│   ├── middlewares/
│   │     ├── auth.middleware.js
│   │     ├── idempotency.middleware.js
│   │     └── error.middleware.js
│
│   ├── utils/
│   │     ├── logger.js
│   │     └── constants.js
│
│   └── jobs/
│         └── outbox.publisher.js
│
├── tests/
│
├── docker-compose.yml
├── package.json
└── README.md
