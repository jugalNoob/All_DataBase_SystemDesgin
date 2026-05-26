🔥 4. Aggregation Pipeline (your favorite part)

Your $map, $filter, $reduce all run here.

Pipeline is:

Stage 1 → Stage 2 → Stage 3 → Stage N


Each stage:

processes stream of documents
passes output to next stage

👉 It is stream-based processing, not batch

⚡ Internal trick:

MongoDB tries to:

Push $match early (optimization)
Use indexes before aggregation
Avoid memory spill if possible