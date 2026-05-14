🧠 9. Expiration System (TTL)

Redis does NOT scan all keys.

It uses:

1. Lazy deletion
delete when accessed
2. Active expiration
background timer removes expired keys