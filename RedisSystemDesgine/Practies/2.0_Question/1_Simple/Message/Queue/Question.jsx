🟢 Basic

1. What is a Queue?
A queue stores jobs/messages and gives them to workers for processing.
Queue = work sharing.

2. What is a Redis Queue?
A Redis Queue uses Redis data structures to store jobs until 
workers process them.


Example: LPUSH → add job, RPOP → remove job.

3. What is a Producer?

A Producer creates and sends jobs to the queue.
Example: Signup service adds an email job.

4. What is a Consumer/Worker?
A Consumer/Worker takes jobs from the queue and processes them.
Example: Worker takes an email job and sends the email.

5. How does a Queue work?

Producer → Queue → Worker.

The queue stores jobs and workers process them.

6. Why use a Queue instead of a direct function/API call?
A queue allows background/asynchronous processing.
The API can respond without waiting for slow work like emails or image processing.

7. Is a Queue synchronous or asynchronous?
A queue is commonly used for asynchronous processing.
The producer doesn't need to wait for the worker to finish.

8. Queue vs Pub/Sub?
Queue = work sharing, normally one worker processes each job.
Pub/Sub = broadcasting, all active subscribers receive the message.

🟡 Important

9. How do LPUSH and RPOP work?
LPUSH adds a job to the left side of a Redis List.
RPOP removes a job from the right side for a worker.

10. Why does only one worker normally receive a job?
RPOP removes the job from the queue.
Therefore, after one worker takes it, other workers cannot take that same job.

11. Can multiple workers use the same Redis queue?
Yes. Multiple workers can consume from the same queue.
They share the workload by processing different jobs.

12. What happens when a worker is offline?
Jobs remain in a properly implemented queue until another worker processes them.
With a simple queue, reliability depends on how jobs are removed/acknowledged.

13. What happens if a worker crashes while processing a job?
With a simple RPOP queue, the job may be lost if it was already removed.
Reliable systems such as BullMQ can detect failures and retry/recover jobs.

14. Can a Redis Queue lose a job?
Yes, a simple LPUSH + RPOP implementation can lose a job if the worker crashes after removing it.
Reliable queue systems provide mechanisms to reduce this risk.

15. How do you retry a failed job?
Use a queue system that supports retries, such as BullMQ.
The failed job can be attempted again, often with a delay/backoff.

16. What is ACK (Acknowledgment)?
ACK means the worker tells the queue: "I successfully processed this job."
If processing fails before acknowledgment, the system can retry the job.

17. What is a Dead-Letter Queue (DLQ)?

A DLQ stores jobs that repeatedly fail 
after the allowed number of retries.
It allows developers to inspect and fix failed jobs later
.

18. How do you prevent duplicate job processing?


Use job IDs/idempotency, proper acknowledgment,

and locking/deduplication mechanisms.

The goal is to make processing safe even if a 
job is delivered more than once.