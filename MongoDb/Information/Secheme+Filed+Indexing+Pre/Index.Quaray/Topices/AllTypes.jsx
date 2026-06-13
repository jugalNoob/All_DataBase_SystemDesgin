1.All.index| 
Index Type | Fields                            | Use Case                | Notes                         |
| ---------- | --------------------------------- | ----------------------- | ----------------------------- |
| Single     | 1 field                           | Simple queries, sorting | IXSCAN                        |
| Compound   | Multiple                          | Multi-field queries     | Leftmost prefix rule          |
| Unique     | 1+ fields                         | Prevent duplicates      | Insert checks                 |
| Sparse     | 1 field                           | Optional fields         | Only indexes docs with field  |
| TTL        | 1 field                           | Auto-delete old docs    | Background thread             |
| Text       | 1+ fields                         | Full-text search        | One text index per collection |
| Geospatial | location                          | Geo queries             | 2d / 2dsphere                 |
| Hashed     | 1 field                           | Sharding key            | Only equality queries         |
| Covered    | Index contains all queried fields | Max performance         | IXSCAN only                   |
| Wildcard   | "$**"                             | Dynamic fields          | Good for schemaless           |




Indexing
├── Single Index
├── Compound Index
├── Multikey Index
├── Text Index
├── TTL Index
├── Sparse Index
├── Partial Index
├── Unique Index
├── Covered Query
├── Explain Execution Stats
├── Index Optimization
├── Index vs Collection Scan
└── Real Interview Questions