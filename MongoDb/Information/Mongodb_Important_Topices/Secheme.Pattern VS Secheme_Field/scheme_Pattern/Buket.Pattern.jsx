You’re using Bucket Pattern correctly (grouping logs by date), but for high-scale logging systems (10k+ logs/min like you aim for), this schema will break.

Let’s improve it for production-grade scalability 🚀

🔥 Problems in Your Current Schema
{
  date: String,
  logs: [{ message, level, timestamp }]
}

❌ Issues:

Unbounded array growth → MongoDB document limit is 16MB

Large arrays = slow writes & reads

Entire document rewritten on every $push

No indexing strategy

String date is inefficient

✅ Production-Ready Bucket Pattern (Improved)
🎯 Goal:

Avoid 16MB limit

Reduce document rewrites

Enable fast querying

Support horizontal scaling

✅ Version 1 — Fixed Size Bucket (Best Practice)

Instead of 1 document per day, create multiple buckets per day.

const LogBucketSchema = new mongoose.Schema({
  bucketKey: {
    type: String, 
    index: true
  }, 
  startTime: {
    type: Date,
    index: true
  },
  endTime: {
    type: Date
  },
  count: {
    type: Number,
    default: 0
  },
  logs: [
    {
      message: String,
      level: {
        type: String,
        enum: ["INFO", "WARN", "ERROR"]
      },
      timestamp: Date
    }
  ]
}, { timestamps: true });

🔥 How bucketKey Should Work

Instead of "2026-01-25"

Use:

2026-01-25_1
2026-01-25_2
2026-01-25_3


OR better:

serviceName_2026-01-25_14:00


This means:

1 bucket per hour

Or per 1000 logs

Or per 10MB size

👉 Control bucket size

🔥 Smart Insert Logic (IMPORTANT)

When inserting:

Find bucket where:

count < 1000

$push log

$inc: { count: 1 }

If full → create new bucket

Example:

await LogBucket.updateOne(
  { bucketKey, count: { $lt: 1000 } },
  {
    $push: { logs: newLog },
    $inc: { count: 1 }
  },
  { upsert: true }
);

🚀 Version 2 — Time Window Bucket (Better for Analytics)

Instead of size-based, use time-based:

1 bucket per minute

1 bucket per hour

Example bucketKey:

authService_2026-01-25T14

🚀 Version 3 — Hybrid (BEST FOR BIG SYSTEMS)

Bucket by:

service + hour + shard


Example:

auth_2026-01-25_14_shard1


This reduces:

Write contention

Lock conflicts

Document hot-spotting

🔥 Indexing Strategy (VERY IMPORTANT)
LogBucketSchema.index({ bucketKey: 1 });
LogBucketSchema.index({ startTime: 1 });
LogBucketSchema.index({ "logs.timestamp": 1 });
LogBucketSchema.index({ "logs.level": 1 });

🚀 When Bucket Pattern Is GOOD


| Use Case                         | Good? |
| -------------------------------- | ----- |
| Logs                             | ✅     |
| Metrics                          | ✅     |
| Chat messages                    | ✅     |
| Large transactional data         | ❌     |
| Frequently updated single record | ❌     |



🧠 If System Is HUGE (100k+ logs/sec)

Bucket pattern alone is not enough.

You combine:

MongoDB → cold storage

Redis → recent logs

Kafka → ingestion

Elasticsearch → search

Like:

Ingestion → Kafka → Worker → Bucket → MongoDB
Search → Elasticsearch

Companies like:

Netflix

Uber

Airbnb

Use this layered log pipeline.

🎯 Final Production Schema (Interview-Level)
const LogBucketSchema = new mongoose.Schema({
  service: { type: String, index: true },
  bucketStart: { type: Date, index: true },
  bucketEnd: { type: Date },
  count: { type: Number, default: 0 },
  logs: [{
    message: String,
    level: { type: String, enum: ["INFO","WARN","ERROR"] },
    timestamp: { type: Date, index: true }
  }]
}, { timestamps: true });

🔥 Interview Answer Summary

If interviewer asks:

“How would you design scalable logging in MongoDB?”

You say:

Use Bucket Pattern

Fixed size or time-based buckets

Prevent 16MB overflow

Add counter field

Use compound index

Avoid document hot-spotting

Use Kafka for ingestion

Use Elasticsearch for search

That answer = 🔥 Senior-level response.