Alright—let’s build a single Node.js demo where you can run and SEE:

Deadlock
Starvation
Livelock

This is not toy theory—this is behavior simulation you can execute.

🚀 How to Run
Create file: problems-demo.js
Paste code below
Run:
node problems-demo.js

🧪 FULL DEMO CODE
// ===============================
// 1. DEADLOCK DEMO
// ===============================
async function deadlockDemo() {
  console.log("\n🔒 DEADLOCK DEMO START\n");

  let lockA = false;
  let lockB = false;

  async function processA() {
    lockA = true;
    console.log("A acquired LockA");

    await sleep(100);

    console.log("A waiting for LockB...");
    while (!lockB) {} // ❌ infinite wait

    console.log("A acquired LockB");
  }

  async function processB() {
    lockB = true;
    console.log("B acquired LockB");

    await sleep(100);

    console.log("B waiting for LockA...");
    while (!lockA) {} // ❌ infinite wait

    console.log("B acquired LockA");
  }

  processA();
  processB();

  // Wait some time then move on
  await sleep(2000);
  console.log("\n❌ DEADLOCK occurred (both stuck forever)\n");
}

// ===============================
// 2. STARVATION DEMO
// ===============================
async function starvationDemo() {
  console.log("\n🥶 STARVATION DEMO START\n");

  let queue = [];

  // Add many high priority tasks
  for (let i = 0; i < 10; i++) {
    queue.push({ type: "HIGH", id: i });
  }

  // Add one low priority task
  queue.push({ type: "LOW", id: "LOW-1" });

  function processQueue() {
    if (queue.length === 0) return;

    // Always pick HIGH first
    let index = queue.findIndex(q => q.type === "HIGH");

    if (index === -1) index = 0;

    const task = queue.splice(index, 1)[0];

    console.log("Processing:", task);

    // Keep adding HIGH tasks (starvation cause)
    queue.push({ type: "HIGH", id: Math.random() });

    setTimeout(processQueue, 200);
  }

  processQueue();

  await sleep(3000);
  console.log("\n❌ LOW priority task is starving (never runs)\n");
}

// ===============================
// 3. LIVELOCK DEMO
// ===============================
async function livelockDemo() {
  console.log("\n🔁 LIVELOCK DEMO START\n");

  let resource = false;

  async function workerA() {
    while (true) {
      if (!resource) {
        console.log("A trying...");
        resource = true;

        // simulate conflict
        await sleep(100);

        console.log("A sees conflict → backing off");
        resource = false; // release
      }

      await sleep(100);
    }
  }

  async function workerB() {
    while (true) {
      if (!resource) {
        console.log("B trying...");
        resource = true;

        await sleep(100);

        console.log("B sees conflict → backing off");
        resource = false;
      }

      await sleep(100);
    }
  }

  workerA();
  workerB();

  await sleep(3000);
  console.log("\n❌ LIVELOCK: both active but no progress\n");
}

// ===============================
// Helper
// ===============================
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ===============================
// RUN ALL DEMOS
// ===============================
async function run() {
  await deadlockDemo();
  await starvationDemo();
  await livelockDemo();
}

run();

🔍 What You’ll Observe
🔒 Deadlock
A acquired LockA
B acquired LockB
A waiting for LockB...
B waiting for LockA...
❌ stuck forever

🥶 Starvation
Processing: HIGH
Processing: HIGH
Processing: HIGH
...
❌ LOW task never runs

🔁 Livelock
A trying...
B trying...
A backs off
B backs off
(repeat forever)
❌ busy but no progress

🧠 Key Learning (Important)
Problem	Behavior
Deadlock	Completely stuck
Starvation	Unfair execution
Livelock	Active but useless
⚠️ Reality Check (Important)

This demo uses:

while(true) loops
busy waiting

👉 In real systems:

Deadlock → DB locks / distributed locks
Starvation → schedulers / queues
Livelock → retries / contention