2. STARVATION


🥶 2. STARVATION
💥 Problem it represents

Some requests never get processed

📍 Where it happens
1. Job Queues

Using Redis / Kafka:

Queue:
VIP → VIP → VIP → VIP → NORMAL


👉 NORMAL request never runs

2. Thread Scheduling

High priority tasks always run
Low priority → ignored

3. Rate Limiting Systems
Heavy users consume all capacity
New users → blocked forever

✅ What concept solves

Starvation concept helps you:

Design fair scheduling
Avoid bias toward specific users/tasks
💡 Real Fix
// FIFO queue
process oldest job first


or

// Priority aging
increase priority over time
