1️⃣7️⃣ BullMQ Workflow

BullMQ uses Redis internally.

Flow:

API Server
   ↓
Add Job
   ↓
Redis Queue
   ↓
Worker
   ↓
Process Job
   ↓
Complete/Retry

Used for:

Emails
Video processing
Background jobs
Notifications