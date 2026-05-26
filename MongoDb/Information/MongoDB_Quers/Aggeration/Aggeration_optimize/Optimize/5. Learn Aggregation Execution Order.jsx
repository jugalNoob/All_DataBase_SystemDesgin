5. Learn Aggregation Execution Order

MongoDB internally optimizes stages.

Understand:

$match
↓
$sort
↓
$group
↓
$project
↓
$facet

Heavy stages:

$group
$sort
$lookup
$facet
$graphLookup

Always reduce data BEFORE these stages.