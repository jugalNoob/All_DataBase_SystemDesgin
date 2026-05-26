12. Learn Aggregation Memory Limits

MongoDB aggregation RAM limit:

100MB

If exceeded:

allowDiskUse: true

Example:

db.orders.aggregate(pipeline, {
  allowDiskUse: true
})

But disk is slower.

Best optimization:

reduce dataset earlier
proper indexing
smaller documents