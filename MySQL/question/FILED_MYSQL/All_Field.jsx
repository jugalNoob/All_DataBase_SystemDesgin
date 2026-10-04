| PostgreSQL Data Type | Example               | Meaning                       | MongoDB Equivalent     |
| -------------------- | --------------------- | ----------------------------- | ---------------------- |
| `INTEGER` / `INT`    | `25`                  | Whole numbers                 | Number (`int`)         |
| `BIGINT`             | `9876543210`          | Very large integer            | Number (`long`)        |
| `SMALLINT`           | `10`                  | Small integer                 | Number                 |
| `NUMERIC(10,2)`      | `1999.99`             | Exact decimal                 | Decimal128             |
| `REAL`               | `10.5`                | Floating-point number         | Double                 |
| `DOUBLE PRECISION`   | `15.789`              | Double-precision float        | Double                 |
| `BOOLEAN`            | `TRUE`, `FALSE`       | Yes/No value                  | Boolean                |
| `CHAR(5)`            | `ABCDE`               | Fixed-length string           | String                 |
| `VARCHAR(100)`       | `Jugal Sharma`        | Variable-length string        | String                 |
| `TEXT`               | `Hello World`         | Long text                     | String                 |
| `DATE`               | `2026-07-01`          | Date only                     | Date                   |
| `TIME`               | `10:30:45`            | Time only                     | Date                   |
| `TIMESTAMP`          | `2026-07-01 10:30:45` | Date and time                 | Date                   |
| `UUID`               | `550e8400-e29b...`    | Unique ID                     | ObjectId/UUID          |
| `JSON`               | `{"name":"Jugal"}`    | JSON data                     | Object                 |
| `JSONB`              | `{"age":22}`          | Binary JSON (faster to query) | Object                 |
| `BYTEA`              | Binary file           | Images/files                  | Binary                 |
| `ENUM`               | `'Pending'`           | One value from a fixed list   | String with validation |
| `ARRAY`              | `{1,2,3}`             | List of values                | Array                  |
| `TEXT[]`             | `{'Node','Kafka'}`    | Array of strings              | Array                  |
| `INTEGER[]`          | `{10,20,30}`          | Array of numbers              | Array                  |
