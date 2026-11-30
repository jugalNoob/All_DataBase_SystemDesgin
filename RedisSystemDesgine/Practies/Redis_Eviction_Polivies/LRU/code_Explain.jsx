9. LFU Node.js code

Again, Node.js code is normal:

await redis.set("product:1", "iPhone");
await redis.set("product:2", "MacBook");
await redis.set("product:3", "Old Mouse");

Now suppose users access:

for (let i = 0; i < 1000; i++) {
  await redis.get("product:1");
}

for (let i = 0; i < 500; i++) {
  await redis.get("product:2");
}

await redis.get("product:3");

Conceptually:

product:1 → 1000 accesses
product:2 → 500 accesses
product:3 → 1 access

If Redis needs to evict something:

product:3
    ↓
LFU candidate

because it is used least frequently.

10. See LFU frequency

Redis has a command:

redis-cli OBJECT FREQ product:1

You may see a value such as:

(integer) 10

The number is Redis's internal LFU frequency representation; it is not simply a raw lifetime access counter.

That's an important detail.