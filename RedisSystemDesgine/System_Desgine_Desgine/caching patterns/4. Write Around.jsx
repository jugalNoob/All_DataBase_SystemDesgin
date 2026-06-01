4. Write Around

Skip cache during write.

Write only to DB.

Flow
Write
 │
 ▼
Database

(No Cache)

Read later:

Redis MISS
 │
 ▼
Database
 │
 ▼
Redis SET
Example

Imagine:

Logs
Audit Records
Analytics

Data written once.

Rarely read.

Why?

If every write goes to cache:

1000000 Writes
10 Reads

Waste of cache memory.

Advantage
No Cache Pollution
Example
System Logs
Clickstream Data
Audit Events



When To Use Write Around

Use when:

Many Writes
Few Reads

Examples:

✅ Audit logs

✅ Login history

✅ User activity tracking

✅ Analytics events

✅ Clickstream data

✅ Sensor/IoT events

Interview Answer

What is Write Around Cache?

In Write Around, data is written directly to the database and skipped from the cache. The cache is populated only when the data is read later. This prevents cache pollution from data that is written frequently but rarely read.

Rule to Remember
Frequently Read  → Cache Aside / Write Through

Rarely Read      → Write Around