| Command  | Meaning           |
| -------- | ----------------- |
| BEGIN    | Start transaction |
| COMMIT   | Save permanently  |
| ROLLBACK | Undo changes      |



When Transactions Are Important

Use transactions when:

✅ Multiple inserts
✅ Payments
✅ Orders
✅ Banking
✅ Inventory updates
✅ Wallet systems
✅ Kafka offset + DB sync
✅ Distributed systems consistency


Important Production Tip

Never use:

pool.query(...)

for multi-query transaction flows.

Instead:

const client = await pool.connect();

Because transaction must use SAME database connection.