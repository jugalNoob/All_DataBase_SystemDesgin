Easy rule
$lookup      → join data
$unwind      → array to object
$replaceWith → replace whole document

A very common pattern is:

$lookup
$unwind
$replaceWith

when you want to return

only the joined document from another collection.