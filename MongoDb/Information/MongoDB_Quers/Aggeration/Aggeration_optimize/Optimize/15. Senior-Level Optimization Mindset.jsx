15. Senior-Level Optimization Mindset

Always ask:

A. Can I reduce documents earlier?

Use:

$match
$project


B. Can index help?

Check:

.explain()


C. Is $lookup necessary?

Sometimes denormalization is faster.

D. Can I precompute analytics?

Use:

cron jobs
Kafka consumers
materialized collections