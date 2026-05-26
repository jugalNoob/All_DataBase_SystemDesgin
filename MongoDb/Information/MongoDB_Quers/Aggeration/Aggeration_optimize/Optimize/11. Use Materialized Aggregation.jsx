11. Use Materialized Aggregation

Advanced companies precompute analytics.

Example:

daily_sales
monthly_stats
analytics_cache

Using:

$merge
$out

Example:

db.orders.aggregate([
  {
    $group: {
      _id: "$country",
      total: { $sum: "$amount" }
    }
  },
  {
    $merge: "country_sales"
  }
])

Used for:

dashboards
BI reports
large analytics