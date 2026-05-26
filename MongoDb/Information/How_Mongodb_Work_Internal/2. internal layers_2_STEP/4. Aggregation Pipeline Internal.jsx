🧠 4. Aggregation Pipeline Internals (VERY DEEP)

Your $map, $filter, $reduce run here.

Pipeline model:
Stage 1 → Stage 2 → Stage 3 → Stage N


Each stage:

👉 streams documents (NOT full batch)

⚡ Internal optimization:

MongoDB does:

✔ Pipeline reordering

Example:

$match → $project → $group


It may convert to:

$match → $group → $project


for efficiency

🧠 Important concept:

👉 Pipeline = streaming execution engine (like Kafka stream processing)