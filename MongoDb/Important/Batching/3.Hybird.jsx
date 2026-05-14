3️⃣ Hybrid Batching (REAL SYSTEMS)

Real production systems combine BOTH:

Send when:
1. batch size reached
OR
2. timeout reached

This is how:

Kafka producers
Kafka consumers
Redis pipelines
Elasticsearch bulk APIs
logging systems

work internally.

Hybrid Code
let batch = [];

const BATCH_SIZE = 5;

const BATCH_TIMEOUT = 5000;


// Flush function
function flushBatch() {

    if (batch.length === 0) return;

    console.log("🔥 Sending Batch:", batch);

    // DB bulk insert here

    batch = [];
}


// Add records
function addToBatch(item) {

    batch.push(item);

    console.log("Collected:", item);

    // Size trigger
    if (batch.length >= BATCH_SIZE) {

        flushBatch();
    }
}


// Time trigger
setInterval(() => {

    flushBatch();

}, BATCH_TIMEOUT);



// Simulate traffic
let count = 1;

setInterval(() => {

    addToBatch(count++);

}, 1000);
Real Flow
High Traffic
100 records quickly
↓
Immediate send
Low Traffic
Only 3 records
↓
Wait timeout
↓
Send after 5 sec
Why Hybrid Is Best

| Problem           | Solution      |
| ----------------- | ------------- |
| Low traffic       | timeout flush |
| High traffic      | size flush    |
| Memory growth     | controlled    |
| DB overload       | reduced       |
| Better throughput | yes           |

