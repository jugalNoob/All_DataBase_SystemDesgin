$facet in MongoDB

$facet means:

Run MULTIPLE aggregation pipelines at 
the SAME TIME on the same data.

It is like:

One input collection
        ↓
 ┌─────────────┬─────────────┬─────────────┐
 │ Pipeline 1  │ Pipeline 2  │ Pipeline 3  │
 └─────────────┴─────────────┴─────────────┘

MongoDB processes data once and produces multiple outputs.


