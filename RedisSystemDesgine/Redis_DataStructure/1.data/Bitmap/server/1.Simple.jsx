🧩 1️⃣ Simple Code (Understand Bitmap First)
🔹 Idea
Each userId = bit position
We mark 1 = active, 0 = inactive
✅ Basic Example (Node.js + Redis)
import { createClient } from "redis";

const client = createClient();
await client.connect();

// Mark user as active
async function markActive(userId) {
  await client.setBit("active:today", userId, 1);
}

// Check if user is active
async function isActive(userId) {
  return await client.getBit("active:today", userId);
}

// Count total active users
async function totalActive() {
  return await client.bitCount("active:today");
}

// Test
await markActive(1);
await markActive(5);
await markActive(10);

console.log(await isActive(5)); // 1
console.log(await totalActive()); // 3

🧠 What’s happening?
User IDs: 1, 5, 10 active

Bitmap:
Index →  0 1 2 3 4 5 6 7 8 9 10
Value →  0 1 0 0 0 1 0 0 0 0  1


👉 Memory used = just bits (super small)