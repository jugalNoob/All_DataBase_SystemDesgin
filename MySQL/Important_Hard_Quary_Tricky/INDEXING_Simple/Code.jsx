:::::::: ============ :::::::::::::::

How to create an index


CREATE INDEX idx_name
ON users(name);


::::::::: ============ :::::::::::::::

Check indexes (MySQL)

SHOW INDEX FROM users;



::::::::: ============ :::::::::::

Drop an index

MySQL:

DROP INDEX idx_name
ON users;

PostgreSQL:

DROP INDEX idx_name;


2. Composite (multi-column) index


CREATE INDEX idx_name_age
ON users(name, age);




. Unique index
CREATE UNIQUE INDEX idx_email
ON users(email);

Prevents duplicate email values.