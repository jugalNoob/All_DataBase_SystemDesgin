L| Feature          | PostgreSQL                           | MongoDB             |
| ---------------- | ------------------------------------ | ------------------- |
| ID               | `SERIAL`, `BIGSERIAL`, `UUID`        | `ObjectId`          |
| String           | `VARCHAR`, `TEXT`                    | String              |
| Number           | `INT`, `NUMERIC`, `DOUBLE PRECISION` | Number              |
| Boolean          | `BOOLEAN`                            | Boolean             |
| Date             | `DATE`, `TIMESTAMP`                  | Date                |
| Enum             | `ENUM`                               | String + validation |
| Array            | `TEXT[]`, `INT[]`                    | Array               |
| Object           | `JSON`, `JSONB`                      | Object              |
| Array of Objects | `JSONB`                              | Array of Objects    |
| Binary           | `BYTEA`                              | Binary              |
