Real-Life Use Cases
1️⃣ E-Commerce Dashboard (MOST COMMON)

Example:

Flipkart
Amazon

One API returns:

✅ total products
✅ category counts
✅ price statistics
✅ top brands
✅ stock analytics

Example
{
  productsByCategory:[...],
  topBrands:[...],
  priceStats:[...],
  stockInfo:[...]
}

Instead of:

4 database queries
4 API calls

Use:

1 aggregation
1 database scan

Very efficient.

2️⃣ Analytics Dashboard

Admin dashboard:

Users count
Orders count
Revenue
Top countries
Recent users

All from one query using $facet.

3️⃣ Social Media App

Instagram/LinkedIn dashboard:

total posts
likes stats
comments stats
trending hashtags

One aggregation.

4️⃣ Search + Pagination

Very famous use case.

Return:

paginated data
total count

at same time.

Example
db.products.aggregate([
  {
    $facet: {

      data: [
        { $skip: 0 },
        { $limit: 10 }
      ],

      totalCount: [
        {
          $count: "count"
        }
      ]

    }
  }
])
Output
{
  data:[ ...10 products ],
  totalCount:[
    { count: 5000 }
  ]
}

Very common in production APIs.

Why $facet Is Powerful

Without $facet:

Query 1 → count
Query 2 → products
Query 3 → analytics
Query 4 → statistics

Problems:

multiple DB hits
more network calls
slower APIs

With $facet:

ONE aggregation
ONE DB scan
MULTIPLE outputs

Faster and scalable.

Internal Working

MongoDB:

Collection Scan
       ↓
 Copies stream internally
       ↓
 Runs multiple pipelines in parallel
       ↓
 Combines result
Important Interview Point

| System        | Use                   |
| ------------- | --------------------- |
| E-commerce    | Filters + pagination  |
| Analytics     | Dashboard metrics     |
| Admin panel   | Multiple reports      |
| Search engine | Count + results       |
| BI systems    | Parallel aggregations |


| `$group`               | `$facet`           |
| ---------------------- | ------------------ |
| One aggregation output | Multiple outputs   |
| Single pipeline        | Multiple pipelines |
| Simple grouping        | Parallel analytics |



Real Company Example

Suppose an Admin Dashboard needs:

User List
Total Users
Active Users
Average Age
Top Cities

Instead of:

Query 1 -> User List
Query 2 -> Total Count
Query 3 -> Active Count
Query 4 -> Avg Age
Query 5 -> Top Cities

You can do:

{
  $facet:{
     users:[...],
     totalUsers:[...],
     activeUsers:[...],
     averageAge:[...],
     topCities:[...]
  }
}

One aggregation call returns everything.





