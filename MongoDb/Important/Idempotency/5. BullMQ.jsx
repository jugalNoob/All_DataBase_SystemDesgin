5. BullMQ → Job ID (Task Tracking)

BullMQ is Redis-based job queue.

Job example:
queue.add("email", { to: "a@gmail.com" }, { jobId: "job_123" })

🔹 jobId purpose:
Identify job uniquely
Prevent duplicate jobs
Retry tracking
Example:

| Job             | jobId   |
| --------------- | ------- |
| send email      | job_101 |
| generate report | job_102 |



🔥 BullMQ Idea:

“jobId = task identity in queue system”