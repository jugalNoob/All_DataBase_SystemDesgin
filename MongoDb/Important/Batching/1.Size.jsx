1️⃣ Size-Based Batching

Send data when batch reaches fixed size.

Example:

Collect 100 records
↓
Send to DB
Code
let batch = [];

const BATCH_SIZE = 5;

function addToBatch(item) {

    batch.push(item);

    console.log("Collected:", item);

    if (batch.length >= BATCH_SIZE) {

        flushBatch();
    }
}

function flushBatch() {

    console.log("🔥 Sending Batch:", batch);

    // DB bulk insert here

    batch = [];
}


// Simulate incoming messages
for (let i = 1; i <= 12; i++) {

    addToBatch(i);
}
Flow
1
2
3
4
5
↓
Send Batch

Then next batch starts.

Problem

If traffic is LOW:

Only 3 records arrive

Batch never sends.