🧩 4. Key Components
1. Payment Service (Core API)

Handles:

Create payment request
Validate user
Publish event to Kafka

Example flow:

POST /pay


Steps:

Validate request
Generate transactionId
Write initial state in MongoDB
Publish event to Kafka

2. Kafka (Event Backbone)
Topics:

| Topic          | Purpose             |
| -------------- | ------------------- |
| payment-init   | New payment request |
| payment-debit  | Wallet debit        |
| payment-credit | Wallet credit       |
| payment-failed | Failure handling    |
| payment-audit  | Logs                |



3. MongoDB (System of Record)

Stores:

Collections:
1. Users
{
  userId,
  balance
}

2. Transactions
{
  transactionId,
  fromUser,
  toUser,
  amount,
  status: "INIT | SUCCESS | FAILED",
  createdAt
}

3. Ledger (VERY IMPORTANT)
{
  transactionId,
  type: "DEBIT | CREDIT",
  amount,
  timestamp
}