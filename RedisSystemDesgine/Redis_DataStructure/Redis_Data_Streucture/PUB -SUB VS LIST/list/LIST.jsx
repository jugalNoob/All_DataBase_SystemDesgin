2. Redis List

Redis List works like:

queue
task pipeline

Messages remain stored until consumed.

List Queue Architecture
Producer --> Redis List --> Consumer

Unlike Pub/Sub:

data stays in Redis
consumer can read later







Step-by-Step List Queue
Step 1: Producer adds job
RPUSH jobs "send-email"

Queue now:

["send-email"]
Step 2: Consumer processes job
LPOP jobs

Result:

"send-email"

Message removed after processing.

Offline Consumer?

YES.

If consumer offline:

message still exists
processed later

This makes List reliable.

Blocking Queue (Important)

Redis supports waiting consumers.

BLPOP jobs 0

Meaning:

wait forever until job arrives

Used heavily in:

worker systems
BullMQ
background processing
Real World List Usage

Used for:

email queues
video processing
order processing
background jobs
task scheduling
Node.js Queue Example

Producer:

await redis.rPush('jobs', JSON.stringify({
   type:'email',
   to:'abc@gmail.com'
}));

Consumer:

while(true){

   const job = await redis.blPop('jobs', 0);

   console.log(job);
}
Pub/Sub vs List Message Flow
Pub/Sub
Publisher
   |
   v
Redis Channel
   |
Subscribers receive instantly

If nobody listening:
Message LOST
List Queue
Producer
   |
   v
Redis List Queue
   |
Consumer reads later

If consumer offline:
Message SAFE
Biggest Interview Difference
Pub/Sub = Fire-and-forget

Redis does NOT care:

who received
who missed

Like WhatsApp live call.

List = Reliable Queue

Redis stores task safely until processed.

Like email inbox.

Multi Consumer Behavior
Pub/Sub

All subscribers get SAME message.

Example:

Sub1 -> receives
Sub2 -> receives
Sub3 -> receives

Broadcast system.

List Queue

Only ONE consumer gets message.

Example:

Worker1 -> gets job
Worker2 -> does not

Load balancing.

Performance


| Feature     | Pub/Sub   | List      |
| ----------- | --------- | --------- |
| Speed       | Very high | High      |
| Reliability | Low       | High      |
| Scalability | Good      | Very good |
| Durability  | No        | Better    |



