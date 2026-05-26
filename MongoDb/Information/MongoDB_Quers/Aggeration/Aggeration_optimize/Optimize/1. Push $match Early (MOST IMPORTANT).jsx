1. Push $match Early (MOST IMPORTANT)

Bad:

[
  { $group: { _id: "$status", total: { $sum: 1 } } },
  { $match: { _id: "ACTIVE" } }
]

Good:

[
  { $match: { status: "ACTIVE" } },
  { $group: { _id: "$status", total: { $sum: 1 } } }
]

Why?

Reduces documents early
Less RAM usage
Faster grouping/sorting

Real world:

status + createdAt + country

filter first before analytics.