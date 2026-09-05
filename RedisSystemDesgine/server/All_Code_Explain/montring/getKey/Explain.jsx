To check how many keys are currently in Redis, use:

1. Count all keys
redis-cli DBSIZE

Example:

(integer) 1250

This means your current Redis database has 1,250 keys.

2. Check keys in a specific database
redis-cli -n 0 DBSIZE

For database 1:

redis-cli -n 1 DBSIZE
3. See all keys

For development/testing:

redis-cli KEYS "*"

⚠️ Don't use KEYS "*" in production with a large Redis database because it can block Redis.

Use SCAN instead:

redis-cli SCAN 0

Or scan through all keys:

redis-cli --scan
4. Count keys by pattern

For example, if your keys are:

user:1
user:2
user:3
cache:user:10
cache:user:20

You can scan:

redis-cli --scan --pattern "user:*"

If you want to count them:

redis-cli --scan --pattern "user:*" | wc -l

So for your Redis monitoring, the main command is:

redis-cli DBSIZE

It is O(1) and safe to use even when Redis has a large number of keys.