14. Real Company Aggregation Flow

Example: Ecommerce Dashboard

Orders Collection
    ↓
$match (date/status)
    ↓
$lookup (user)
    ↓
$unwind items
    ↓
$group revenue
    ↓
$facet
    ├── top products
    ├── total sales
    ├── country stats
    └── monthly graph