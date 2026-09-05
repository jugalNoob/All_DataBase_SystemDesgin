| Topic          | Level                  |
| -------------- | ---------------------- |
| `$match`       | Basic filtering        |
| `$group`       | Analytics              |
| `$lookup`      | Joins                  |
| `$facet`       | Parallel pipelines     |
| `$bucket`      | Range analytics        |
| `$bucketAuto`  | Dynamic analytics      |
| `$project`     | Response shaping       |
| `$cond`        | Conditional logic      |
| `$unwind`      | Array decomposition    |
| `$replaceRoot` | Document restructuring |



Aggregation/
│
├───1.Match
├───2.Project
├───3.Group
├───4.Sort
├───5.Skip-Limit
├───6.Lookup
├───7.Unwind
├───8.ReplaceRoot
├───9.Facet
├───10.Bucket
├───11.BucketAuto
├───12.Cond
├───13.AddFields
├───14.Set-Unset
├───15.Expr
├───16.Count
├───17.GraphLookup
├───18.UnionWith
├───19.WindowFunctions
├───20.Performance
│       explain.js
│       indexes.js
│       optimization.js
│
└───21.Real-World
        ecommerce.js
        analytics.js
        dashboard.js
        chat-app.js