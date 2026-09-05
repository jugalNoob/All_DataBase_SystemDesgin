Q what is Meaning of this Doucment Number and Ranks and DensRanks?


Easy way to remember
$documentNumber → Every document gets a unique number: 1, 2, 3, 4, 5
$rank → Same values share the same rank, and the next rank is skipped: 1, 2, 2, 4, 5
$denseRank → Same values share the same rank, but no ranks are skipped: 1, 2, 2, 3, 4



Q1. Can sortBy use more than one field?

Answer:

Yes. sortBy supports multiple fields. MongoDB sorts them from left to right.

Example:

sortBy: {
    name: 1,
    salary: 1
}
Q2. How does MongoDB sort when multiple fields are used?

Answer:

MongoDB sorts using this order:

First by name.
If two documents have the same name, then by salary.

Example:

[
 {name:"Jugal", salary:50000},
 {name:"Ankit", salary:25000},
 {name:"Jugal", salary:35000}
]

After sorting:

Ankit 25000
Jugal 35000
Jugal 50000
Q3. Why is salary used when name is the same?

Answer:

Because salary is the second sorting field.

MongoDB first checks name. If the names are equal, it compares salary.

Q4. Does $shift follow both sorting fields?

Answer:

Yes.

$shift always follows the final sorted order produced by all the fields in sortBy.

Example:

sortBy: {
    name: 1,
    salary: 1
}

$shift moves according to this combined sorting order.

Q5. What happens if only one field is used?

Example:

sortBy: {
    name: 1
}

Answer:

MongoDB sorts only by name.

If two documents have the same name, their relative order is not guaranteed unless you add another sort field (such as salary or _id).

Q6. What is the execution order?

Answer:

Collection
      ↓
sortBy (first field)
      ↓
If same value → second field
      ↓
If same again → third field
      ↓
Final sorted order
      ↓
$shift
Q7. Can I sort by three fields?

Answer:

Yes.

Example:

sortBy: {
    department: 1,
    name: 1,
    salary: -1
}

MongoDB sorts like this:

Department
Name
Salary (descending)
Q8. Does the order of fields matter?

Answer:

Yes.

These are not the same:

sortBy: {
    name: 1,
    salary: 1
}

and

sortBy: {
    salary: 1,
    name: 1
}
First query: sort by name, then salary.
Second query: sort by salary, then name.

The order of fields changes the final result.

Interview Definition

Q: Can sortBy use multiple fields?

Answer:

Yes. MongoDB sorts documents from left to right using the fields in sortBy. The first field is the primary sort, the second field is used when the first field has duplicate values, the third field is used when the first two fields are the same, and so on. Window functions like $shift, $rank, and $documentNumber always operate on this final sorted order.