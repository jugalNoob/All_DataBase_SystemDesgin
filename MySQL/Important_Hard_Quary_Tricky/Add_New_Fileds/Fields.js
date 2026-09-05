1. Add a new status field
ALTER TABLE users
ADD COLUMN status VARCHAR(20);
2. Add status with a default value
ALTER TABLE users
ADD COLUMN status VARCHAR(20) DEFAULT 'active';
3. Add field and make it NOT NULL
ALTER TABLE users
ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'active';
4. Then update existing users
UPDATE users
SET status = 'active';
Important difference
UPDATE users
SET status = 'active';

➡️ Changes data in an existing column.

ALTER TABLE users
ADD COLUMN status VARCHAR(20);

➡️ Changes the table structure by creating a new column.

So your requirement "Add New Fields → users → status" is usually:

ALTER TABLE users
ADD COLUMN status VARCHAR(20) DEFAULT 'active';