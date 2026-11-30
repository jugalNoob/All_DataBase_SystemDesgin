14. Two-Phase Commit (2PC) and 15. Three-Phase Commit (3PC)
Both are distributed transaction protocols. They help multiple servers or databases agree on whether to complete a transaction or cancel it.

Imagine your application uses two databases:
- Bank A: deduct money from Jugal's account.
- Bank B: add money to Rahul's account.
If money is deducted from Bank A but not added to Bank B, the transaction becomes inconsistent. 2PC and 3PC are designed to coordinate this kind of work.
14. Two-Phase Commit (2PC)
2PC has two phases: Prepare and Commit.
Coordinator

Manages the transaction


Phase 1 — Prepare
The coordinator asks every database: “Can you commit this transaction?”Bank A

Ready

Bank B

Ready




Phase 2 — Commit
If every participant votes YES, the coordinator tells everyone to commit. If any participant votes NO, the coordinator tells everyone to abort.


Example
Suppose Jugal transfers ₹500 to Rahul.
1. Bank A prepares the deduction of ₹500.
2. Bank B prepares the addition of ₹500.
3. Both say YES.
4. The coordinator sends COMMIT.
5. Both databases commit their changes.
If Bank B says NO, the coordinator requests an abort instead.

Important: During the prepare phase, participants may need to keep locks and prepared transaction state until they learn the final decision.
The main problem with 2PC
2PC can block.

Suppose both banks say YES, but the coordinator crashes before sending the final decision.

The banks may not know whether to commit or abort. They can remain waiting while holding resources until they can recover or learn the decision.
15. Three-Phase Commit (3PC)
3PC adds one extra phase to reduce the chance of participants waiting indefinitely.

Its three phases are:
1. CanCommit? — Ask whether participants are able to commit.
2. PreCommit — Tell participants to prepare for the final commit.
3. DoCommit — Tell participants to commit the transaction.
Coordinator

Phase 1 — CanCommit?
Coordinator asks all participants whether they can perform the transaction.

All YES → continue


Phase 2 — PreCommit
Coordinator tells participants to prepare for committing. Participants acknowledge that they are prepared.

If a participant rejects or a timeout occurs, the protocol follows its abort/recovery rules.


Phase 3 — DoCommit
Coordinator sends the final commit instruction, and participants commit their changes.

How does 3PC help?
In 2PC, participants can be stuck after voting YES if the coordinator crashes.

3PC adds the PreCommit phase. Under its assumptions, this extra phase helps participants distinguish between states where committing is safe and states where aborting is appropriate.

However, 3PC is not a perfect solution. Network partitions, delayed messages, and failures can still cause problems. Its guarantees depend on assumptions such as bounded communication delays and failure detection.
2PC vs 3PC
Feature	2PC	3PC
Number of phases	2	3
Phases	Prepare → Commit/Abort	CanCommit → PreCommit → DoCommit
Extra coordination	Less	More
Can block after coordinator failure?	Yes	Designed to reduce blocking under its assumptions
Network partition handling	Limited	Still has limitations
Complexity	Lower	Higher

How does this relate to your Node.js projects?
Suppose you have a Node.js application that transfers money between two separate database systems.
- 2PC: Both systems coordinate a single distributed transaction through a coordinator.
- 3PC: Adds an intermediate pre-commit stage to improve failure handling.
- Saga pattern: Uses separate local transactions and compensating actions, such as refunding money if a later step fails.
For many modern web applications, the Saga pattern or a transactional outbox is often more practical than implementing 2PC or 3PC yourself.

For example, in a Node.js + MongoDB + Kafka project, you can save the user's update and an outbox event in the same MongoDB transaction, then publish that event to Kafka. This is not 2PC: MongoDB and Kafka are not participating in one atomic, cross-system commit.
Interview answers
2PC: Two-Phase Commit is a distributed transaction protocol with a prepare phase and a commit/abort phase. It coordinates participants to reach a common decision but can block if the coordinator fails at a critical time.

3PC: Three-Phase Commit adds a pre-commit phase between voting and final commit. It aims to reduce blocking, but relies on stronger timing and failure assumptions and does not eliminate all distributed failure problems.