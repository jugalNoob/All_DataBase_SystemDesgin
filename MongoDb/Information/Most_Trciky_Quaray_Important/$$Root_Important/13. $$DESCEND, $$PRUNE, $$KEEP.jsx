13. $$DESCEND, $$PRUNE, $$KEEP

These are commonly used with $redact.

$$KEEP

Keep the document.

{
  $redact: {
    $cond: [
      { $eq: ["$public", true] },
      "$$KEEP",
      "$$PRUNE"
    ]
  }
}
$$PRUNE

Remove the current document/subtree.

$$DESCEND

Continue into nested documents.

Think:

$redact
   │
   ├── $$KEEP
   │      → keep
   │
   ├── $$PRUNE
   │      → remove
   │
   └── $$DESCEND
          → go deeper