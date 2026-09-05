Example
CREATE TABLE users (
    id UUID,
    name VARCHAR(100),
    age INTEGER,
    salary NUMERIC(10,2),
    active BOOLEAN,
    created_at TIMESTAMPTZ
);

Here:

id         → UUID
name       → VARCHAR
age        → INTEGER
salary     → NUMERIC
active     → BOOLEAN
created_at → TIMESTAMPTZ

You can check the fields and their types in PostgreSQL with:

SELECT
    column_name,
    data_type
FROM information_schema.columns
WHERE table_name = 'users';

Or in psql:

\d users

One important point from your previous query: because your id value is:

07e3cead-ca32-43dc-948d-4c2888690ffc

your id column is likely a UUID type, while age would normally be an INTEGER.