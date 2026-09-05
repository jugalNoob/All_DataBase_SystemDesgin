2. $$CURRENT

$$CURRENT means:

The document/value currently being evaluated.

Usually:

$$CURRENT

is similar to:

$$ROOT

at the beginning of a pipeline.

For example:

{
  $project: {
    data: "$$CURRENT"
  }
}

Conceptually:

MongoDB document
      ↓
 $$CURRENT
      ↓
current document

The important difference appears when you use nested expressions such as $map, $filter, etc., because $$CURRENT can change with the evaluation context.