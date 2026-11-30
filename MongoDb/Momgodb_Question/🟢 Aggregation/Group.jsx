$group in MongoDB: It groups documents
based on a common field 
and calculates results
like count, sum, or average.


Understand the code:

- $group groups documents.

- _id: "$country" means group by the value of the country field.

- $sum: 1 adds one for each document in the group.

- totalUsers is the name of the calculated output field.

Important: Inside $group, _id identifies the group, not
 an individual user's document ID.