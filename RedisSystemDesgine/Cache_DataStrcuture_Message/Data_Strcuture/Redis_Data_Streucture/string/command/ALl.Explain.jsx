1. Basic String Commands

| Command  | Meaning          | Example            |
| -------- | ---------------- | ------------------ |
| `SET`    | Set value        | `SET name "jugal"` |
| `GET`    | Get value        | `GET name`         |
| `DEL`    | Delete key       | `DEL name`         |
| `EXISTS` | Check key exists | `EXISTS name`      |



⚡ 2. Update & Append


| Command  | Meaning                            | Example                 |
| -------- | ---------------------------------- | ----------------------- |
| `APPEND` | Add text to existing value         | `APPEND name " sharma"` |
| `GETSET` | Set new value and return old value | `GETSET name "new"`     |



🔢 3. Atomic Counters (VERY IMPORTANT 🚀)


| Command  | Meaning       | Example           |
| -------- | ------------- | ----------------- |
| `INCR`   | Increase by 1 | `INCR views`      |
| `INCRBY` | Increase by N | `INCRBY views 10` |
| `DECR`   | Decrease by 1 | `DECR views`      |
| `DECRBY` | Decrease by N | `DECRBY views 5`  |



⏰ 4. Expiry (TTL system)


| Command  | Meaning                   | Example                   |
| -------- | ------------------------- | ------------------------- |
| `EXPIRE` | Set expiry time (seconds) | `EXPIRE token 60`         |
| `TTL`    | Check remaining time      | `TTL token`               |
| `SETEX`  | Set value with expiry     | `SETEX token 60 "abc"`    |
| `PSETEX` | Expiry in milliseconds    | `PSETEX token 5000 "abc"` |


⚡ 5. Conditional SET (VERY IMPORTANT)

| Command  | Meaning                | Example              |
| -------- | ---------------------- | -------------------- |
| `SET NX` | Set only if NOT exists | `SET lock "1" NX`    |
| `SET XX` | Set only if EXISTS     | `SET user "data" XX` |




🔗 6. Multiple Keys Operations

| Command    | Meaning            |
| ---------- | ------------------ |
| `SETBIT`   | Set bit value      |
| `GETBIT`   | Get bit value      |
| `BITCOUNT` | Count bits         |
| `BITOP`    | Bitwise operations |


🔥 FULL SUMMARY TABLE


| Category    | Commands                   |
| ----------- | -------------------------- |
| Basic       | SET, GET, DEL, EXISTS      |
| Update      | APPEND, GETSET             |
| Counter     | INCR, INCRBY, DECR, DECRBY |
| Expiry      | EXPIRE, TTL, SETEX, PSETEX |
| Conditional | SET NX, SET XX             |
| Multi-key   | MSET, MGET                 |
| Bit ops     | SETBIT, GETBIT             |
