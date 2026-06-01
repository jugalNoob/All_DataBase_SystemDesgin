What is Rebalancing?

Whenever:

New Consumer Joins
Consumer Leaves
Consumer Crashes
Partitions Change

Kafka redistributes partitions.

Example:

Before:

P0 → A
P1 → B
P2 → C

New Consumer D joins.

After rebalance:

P0 → A
P1 → B
P2 → C
P3 → D

or some balanced distribution.

Why is Coordination Important?

Without coordinator:

Consumer A reads P0
Consumer B reads P0
Consumer C reads P0

Duplicate processing.

Or:

Nobody reads P2

Data loss in processing.

Coordinator prevents this.