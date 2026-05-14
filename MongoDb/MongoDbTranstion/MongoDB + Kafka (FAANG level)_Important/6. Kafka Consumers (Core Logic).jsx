⚙️ 6. Kafka Consumers (Core Logic)
🔵 Consumer 1: Wallet Debit Service
payment-init → debit wallet


Steps:

Check balance
If sufficient:
debit user
emit event → payment-debit
else:
emit → payment-failed
MongoDB update (atomic)
db.users.updateOne(
  { userId: "U1", balance: { $gte: 500 } },
  { $inc: { balance: -500 } }
)


👉 This prevents double spend

🔵 Consumer 2: Credit Service

Listens:

payment-debit


Steps:

Credit receiver
Update ledger
db.users.updateOne(
  { userId: "U2" },
  { $inc: { balance: +500 } }
)

🔵 Consumer 3: Ledger Service (Audit System)

Stores immutable history:

Every debit/credit is logged
Used for compliance (FAANG requirement)
🔵 Consumer 4: Failure Handler

If any step fails:

retry from Kafka
or send to DLQ (Dead Letter Queue)