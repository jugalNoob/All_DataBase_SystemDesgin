9. Reduce $unwind

$unwind can explode documents.

Example:

{
  $unwind: "$items"
}

If 1 document has 1000 items:


→ becomes 1000 documents.

Optimization:

Use filtering before unwind.

[
  { $match: { status: "ACTIVE" } },
  { $unwind: "$items" }
]


