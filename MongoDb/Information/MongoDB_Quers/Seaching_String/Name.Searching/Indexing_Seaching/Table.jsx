| Search          | Example              | Meaning                               |
| --------------- | -------------------- | ------------------------------------- |
| Single word     | `"apple"`            | Find documents containing `apple`     |
| Multiple words  | `"apple iphone"`     | `apple` OR `iphone`                   |
| Exact phrase    | `"\"Apple iPhone\""` | Match the exact phrase                |
| Exclude word    | `"apple -iphone"`    | Include `apple`, exclude `iphone`     |
| Relevance score | `$meta: "textScore"` | Rank results by relevance             |
| Combine filters | `$text` + `price`    | Text search with normal query filters |
