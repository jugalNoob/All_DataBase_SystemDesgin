| Query                       | Example                                      |
| --------------------------- | -------------------------------------------- |
| Contains one value          | `WHERE 'Coding' = ANY(hobbies)`              |
| Contains specific values    | `WHERE hobbies @> ARRAY['Coding']`           |
| Contains multiple values    | `WHERE hobbies @> ARRAY['Coding','Cricket']` |
| Overlaps with another array | `WHERE hobbies && ARRAY['Coding','Music']`   |
| Convert array to rows       | `SELECT unnest(hobbies)`                     |
