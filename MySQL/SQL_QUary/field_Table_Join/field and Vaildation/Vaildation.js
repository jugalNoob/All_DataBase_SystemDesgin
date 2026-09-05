CREATE TABLE users (
    id UUID PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    age INTEGER CHECK (age >= 18),
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

Think of it like this:

DATA TYPE   → What kind of data?
NOT NULL    → Is a value required?
UNIQUE      → Can duplicates exist?
PRIMARY KEY → Is this the row's identity?
CHECK       → Does the value satisfy my rule?
DEFAULT     → What value if nothing is provided?