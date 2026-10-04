1. ::::::::::::::::::::::

The main difference is expiration time.

SET

SET stores a value without automatic expiration.

SET name "Jugal"

Now:

name → Jugal

It stays in Redis until you delete it or overwrite it.



Compare

Without expiration:

await redis.set("name", "Jugal");

With expiration:

await redis.set("name", "Jugal", { ex: 10 });





| `SET`               | `SETEX`                   |
| ------------------- | ------------------------- |
| Stores value        | Stores value              |
| No automatic expiry | Has expiry                |
| `SET name "Jugal"`  | `SETEX name 60 "Jugal"`   |
| Data remains        | Data expires after 60 sec |


Node.js example
await redis.set("name", "Jugal" , {ex:10});

With expiration:

await redis.setEx("name", 60, "Jugal");

Remember: setEx() is very useful for cache, OTP, sessions, and temporary data.



