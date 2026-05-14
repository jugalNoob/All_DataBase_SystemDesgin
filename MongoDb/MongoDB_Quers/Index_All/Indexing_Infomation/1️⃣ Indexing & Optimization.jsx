1️⃣ Indexing & Optimization

Answer Tip: Show knowledge of index types and performance tuning.

"I have extensive experience designing MongoDB indexes to optimize query performance. I’ve used:

Single-field indexes for simple queries and sorting

Compound indexes following the leftmost prefix rule for multi-field queries

Unique, sparse, and TTL indexes for data integrity, optional fields, and auto-cleanup

Text and geospatial indexes for search and location-based queries

Covered queries to avoid fetching full documents, maximizing IXSCAN performance

I regularly use explain("executionStats") to analyze whether queries use IXSCAN or COLLSCAN, and tune indexes accordingly for large collections."