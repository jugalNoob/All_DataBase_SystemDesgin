4. PostgreSQL vs MySQL data types
Requirement	PostgreSQL	MySQL
Text	VARCHAR, TEXT	VARCHAR, TEXT
Integer	INTEGER, BIGINT	INT, BIGINT
Decimal	NUMERIC, DECIMAL	DECIMAL
Boolean	BOOLEAN	BOOLEAN (alias for TINYINT(1))
Enum	Custom CREATE TYPE ... AS ENUM	Column-level ENUM(...)
Array	Native array types, e.g. TEXT[]	No equivalent general-purpose native array column
JSON object	JSONB, JSON	JSON
Unique identifier	UUID	Commonly CHAR(36) or BINARY(16)
Date and time	DATE, TIMESTAMP, TIMESTAMPTZ	DATE, DATETIME, TIMESTAMP
Binary data	BYTEA	BLOB