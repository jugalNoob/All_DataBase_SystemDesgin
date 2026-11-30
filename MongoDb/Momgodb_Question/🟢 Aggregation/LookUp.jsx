$lookup in MongoDB: It joins documents from 
another collection using a matching field, 
similar to JOIN in SQL.



Field	Simple meaning
from	   Collection to join
localField	 Matching field in the current collection
foreignField	Matching field in the other collection
as	        Name of the output array containing matching documents
pipeline	Optional stages to filter or process the joined documents
let	Optional variables to use inside the lookup pipeline
Remember: $lookup = Join two collections.