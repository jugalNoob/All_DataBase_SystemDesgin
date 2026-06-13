await client.xAck('mystream', 'mygroup', '1607515091701-0');

| `XACK`          | Mark processed               |
| `XPENDING`      | View unacknowledged messages |


XREADGROUP
     ↓
 Receive Job

XACK



One-Line Interview Answer
XACK = Marks a stream message as successfully processed by a consumer.
XPENDING = Shows messages that were delivered to consumers but have not yet been acknowledged, often because processing failed or the worker crashed.

Think:

XREADGROUP
     ↓
 Receive Job

XACK
     ↓
 Job Done ✅

No XACK
     ↓
 XPENDING ⚠️

 


await redis.xAck(
  'orders',
  'workers',
  '1750000001-0'
);

Meaning:

Job completed successfully.


What Happens If You DON'T XACK?

Worker gets:

Order101

Then server crashes:

💥 Worker crashed

No XACK was sent.

Redis thinks:

Maybe this job was never completed.

So Redis keeps it in the Pending List.

XPENDING

XPENDING means:

"Show me messages that were delivered but never acknowledged."

Example:

XPENDING orders workers

Output (conceptually):

Order101 -> worker1
Order102 -> worker2

Meaning:

These jobs were given to workers
but Redis never received XACK.
Visual Flow
Success Case
Producer
   |
 XADD
   |
   v

Stream
   |
 XREADGROUP
   |
   v

Worker1
   |
 Process Job
   |
 XACK
   |
   v

Completed ✅

No pending messages.

Failure Case
Producer
   |
 XADD
   |
   v

Stream
   |
 XREADGROUP
   |
   v

Worker1
   |
 Process Job
   |
 💥 Crash
   |
 No XACK

Redis:

Pending Messages

Order101

Why XPENDING Is Important

Imagine:

1000 email jobs

Worker crashes after receiving 50 jobs.

You want to know:

Which jobs were never completed?

Use:

XPENDING emailStream emailWorkers

Redis shows:

50 pending jobs
Easy Analogy

Suppose your manager gives you a task.

Manager -> "Complete Report"

You finish it:

"Done."

That's:

XACK

If you disappear:

No response

Manager keeps a list:

Pending Tasks

That's:

XPENDING
Interview Table