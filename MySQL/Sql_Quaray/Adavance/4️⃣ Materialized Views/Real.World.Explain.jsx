Real-World Example

Imagine a dashboard:

Total Users by City
Total Orders by Day
Revenue by Month

These calculations may take:

5 seconds
10 seconds
20 seconds

Running them on every page load is expensive.

Instead:

Nightly Job
      ↓
REFRESH MATERIALIZED VIEW
      ↓
Store results

Dashboard reads:

SELECT * FROM city_stats;

in milliseconds.