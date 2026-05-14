7️⃣ Interview Question

Q: Where are transactions used in real systems?

Examples:

Wallet transfer

Bank payment

Order payment

Inventory update

Companies like PayPal, Stripe, and Amazon rely heavily on transactional consistency for financial operations.

8️⃣ Simple Practice Version (Even Shorter)
const session = await mongoose.startSession();

try {

 session.startTransaction();

 sender.balance -= amount;
 receiver.balance += amount;

 await sender.save({session});
 await receiver.save({session});

 await session.commitTransaction();

} catch(err){

 await session.abortTransaction();

}


✅ Practice Goal

Understand the rule:

Multiple operations
        │
Either ALL succeed
        │
Or ALL rollback


That is the core idea of transactions.