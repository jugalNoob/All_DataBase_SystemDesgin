🎯 Interview Answer (Very Important)

If interviewer asks:

What is the difference between Write-Through 
and Write-Behind?

You say:

✅ Write-Through

Data is written to DB first

Then cache is updated

Strong consistency

Slightly slower


✅ Write-Behind

Data written to cache first

DB updated asynchronously

Very fast

Eventual consistency

Risk of data loss if system crashes



🚀 Based On Your Architecture

Since you are using:

Redis (L2 cache)

L1 memory cache

Kafka

Background consumer

👉 You are building a high-throughput event-driven write-behind architecture

This is actually very strong for system design interviews.

🔥 Bonus: When To Use What?


| Scenario            | Use           |
| ------------------- | ------------- |
| Banking / Payments  | Write-Through |
| Analytics / Logs    | Write-Behind  |
| Real-time feed      | Write-Behind  |
| User profile update | Write-Through |
