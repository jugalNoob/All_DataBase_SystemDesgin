🟢 Population
28. What is populate()?

populate() replaces ObjectId reference with actual document data.

Example:

User:

{
_id:1,
name:"Jugal"
}

Post:

{
title:"MongoDB",
userId:1
}

Schema:

userId:{
type:
mongoose.Schema.Types.ObjectId,
ref:"User"
}

Query:

Post.find()
.populate("userId")

Result:

{
title:"MongoDB",

userId:{
name:"Jugal"
}

}
29. Why use populate()?

To get related data.

Example:

User

 |

Posts

 |

Comments

Instead of multiple queries.

30. Populate vs Aggregation $lookup

Populate	$lookup

Mongoose feature	MongoDB feature

Application side	Database side

Easier syntax	More powerful

Good for simple relations	Good for complex joins

31. When avoid Populate?

Avoid when:

Large datasets
Many relationships
High traffic APIs

Example:

Bad:

Get 1 million users
   |
Populate posts
   |
Memory problem

Better:

Aggregation
Separate APIs
Caching