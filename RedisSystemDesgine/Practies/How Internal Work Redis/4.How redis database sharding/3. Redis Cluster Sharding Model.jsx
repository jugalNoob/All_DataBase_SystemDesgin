🌍 3. Redis Cluster Sharding Model (CORE IDEA)

Redis does NOT shard randomly.

It uses:

🔢 👉 Hash Slot System (16,384 slots)

Every key belongs to one slot.

slot = CRC16(key) % 16384