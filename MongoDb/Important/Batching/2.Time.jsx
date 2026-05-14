2️⃣ Time-Based Batching

Send every fixed time.

Example:

Send every 5 seconds

even if only few records exist.

Code
let batch = [];

function addToBatch(item) {

    batch.push(item);

    console.log("Collected:", item);
}


// Every 5 seconds
setInterval(() => {

    if (batch.length > 0) {

        console.log("🔥 Sending Batch:", batch);

        // DB insert here

        batch = [];
    }

}, 5000);


// Simulate messages
addToBatch(1);
addToBatch(2);
addToBatch(3);
Flow
Wait 5 seconds
↓
Send whatever exists
Problem

If traffic is HUGE:

50,000 records in 5 seconds

Memory may grow too much.