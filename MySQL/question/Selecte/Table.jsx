| Operation       | MongoDB     | PostgreSQL       |
| --------------- | ----------- | ---------------- |
| Insert          | insertOne() | INSERT           |
| Insert + return | auto        | RETURNING *      |
| Find one        | findOne()   | SELECT + LIMIT 1 |
| Find many       | find()      | SELECT           |
