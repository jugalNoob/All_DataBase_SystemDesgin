In MongoDB, Oplog means:

A special log that stores every change happening in the primary database.

Full name:

Operations Log

Short name:

Oplog

::::::::----::::::
 
Easy Real-Life Example

Think like:

School attendance register

Teacher writes:

Rahul Present
Aman Absent

Other teachers copy from that register.

MongoDB works similarly.



MongoDB Oplog Flow:::--:::

Client Write
    ↓
Primary Database
    ↓
Oplog Entry Created
    ↓
Secondaries Read Oplog
    ↓
Secondaries Copy Same Changes




::::---:::


Example

User updates payment:

db.orders.updateOne(
 { _id: 1 },
 { $set: { status: "paid" } }
)

MongoDB writes operation into oplog.

::::::::::::::::::::::::::::::::::::::::::-----:::::::

Oplog Entry Looks Like
{
 ts: Timestamp(...),
 op: "u",
 ns: "shop.orders",
 o: { $set: { status: "paid" } }
}

Meaning:

Update order status to paid


::::---:::
Why Oplog Important?

Without oplog:

Secondaries would not know
what changed in primary

Oplog helps replication.


imple Understanding

Primary says:

"Hey secondary,
copy these changes"

Oplog is that message/history.



:-:

Think Like WhatsApp Sync

Phone A:

Send message

Cloud stores activity log.

Phone B syncs from that log.

MongoDB oplog works similarly.



:-:

Oplog is Circular

VERY IMPORTANT.

MongoDB oplog behaves like:

circular queue

Old entries removed automatically.

New entries added continuously.



::--:::

Example
[1][2][3][4][5]

New entry comes:

[2][3][4][5][6]

Oldest removed.



:-:
Problem if Secondary Too Slow

If secondary cannot catch up before oplog overwritten:

Full resync needed

This is expensive.




Companies Increase Oplog Size

Large systems use:

large oplog size

Example:

50GB
100GB
500GB

to allow secondaries more time.

Important MongoDB Commands

Check oplog info:

rs.printReplicationInfo()

Check replication lag:

rs.printSecondaryReplicationInfo()
Super Simple Definition
Oplog = history of database changes
used for replication
Interview One-Line Answer

Oplog in MongoDB is a special operations log used by replica sets where the primary records all database changes, and secondary nodes continuously read and replay those changes for replication.
