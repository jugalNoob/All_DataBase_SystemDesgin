🟢 Transactions
9. What is a Transaction?

A transaction is a group of database operations that succeed or fail together.

Example:

Bank transfer:

Account A - ₹100

Account B + ₹100

Both operations must happen.

If one fails:

Rollback


10. Why use Transactions?

Used when data consistency is important.

Examples:

Banking
Payments
Orders
Inventory


11. What is a Session?

A session represents a connection context for transactions.

Example:

const session =
await mongoose.startSession();

session.startTransaction();


12. How Transactions work in MongoDB?

Example:

const session =
await mongoose.startSession();


session.startTransaction();


try{

await Account.updateOne(
{},
{
$inc:{
balance:-100
}
},
{
session
}
);


await Account.updateOne(
{},
{
$inc:{
balance:100
}
},
{
session
}
);


await session.commitTransaction();


}
catch(error){

await session.abortTransaction();

}

Flow:

Start Transaction

      |
Operations

      |
Success?
 /       \
Yes       No

Commit   Rollback


13. What are ACID properties?

ACID:

Atomicity

All operations happen or none happen.

Example:

Money deducted
+
Money added

Both together.

Consistency

Database remains valid.

Example:

Balance cannot become invalid.

Isolation

Transactions do not interfere.

Durability

Committed data stays permanently.

14. Can Transactions work on standalone server?

No.

MongoDB transactions require:

Replica Set
Sharded Cluster