$setWindowFields in MongoDB

$setWindowFields is an advanced aggregation stage used for:

running totals
rankings
moving averages
analytics
time-series calculations
SQL-like window functions

It works similarly to SQL:

OVER (PARTITION BY ...)

Very important for:

banking
finance
dashboards
analytics systems
leaderboards
interview preparation
Simple Meaning

Normal $group:

groups documents together

But $setWindowFields:

calculates values across nearby documents
WITHOUT destroying original documents

This is the BIG difference.