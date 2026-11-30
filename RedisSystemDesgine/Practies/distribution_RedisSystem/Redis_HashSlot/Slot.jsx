2. Hash Slots

Instead of directly doing:

hash(key) % number_of_nodes

Redis Cluster uses:

CRC16(key) % 16384

So:

"user:101"
      ↓
CRC16
      ↓
hash slot
      ↓
Node A

Example:

user:101 → slot 1520 → Primary A

user:500 → slot 7000 → Primary B

user:900 → slot 15000 → Primary C
13. Why 16,384 slots?

Think of the slots as fixed buckets.

0 ─────────────────────────────── 16383

Redis distributes these slots among nodes.

Example:

Node A
0 ───── 5460

Node B
5461 ───── 10922

Node C
10923 ───── 16383

If you add Node D, slots can be redistributed.

Before:

A → 0-5460
B → 5461-10922
C → 10923-16383

After:

A → some slots
B → some slots
C → some slots
D → new slots