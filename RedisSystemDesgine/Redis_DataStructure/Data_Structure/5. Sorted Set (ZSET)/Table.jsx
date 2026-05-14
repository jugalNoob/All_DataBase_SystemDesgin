⚡ Most Important (Interview Focus 🔥)

If short on time, remember these:

ZADD → insert
ZINCRBY → update score
ZREVRANGE → top users
ZREVRANK → rank
ZREM → delete
ZREMRANGEBYSCORE → cleanup
ZRANGEBYSCORE → time-based queries




| Category            | Command                 | Syntax                               | What it Does                     | Example Use Case              |
| ------------------- | ----------------------- | ------------------------------------ | -------------------------------- | ----------------------------- |
| ➕ Add / Update      | `ZADD`                  | `ZADD key score value`               | Add or update element with score | Add user score in leaderboard |
| 🔼 Increment        | `ZINCRBY`               | `ZINCRBY key inc value`              | Increase score of element        | Increase game points          |
| 📥 Get Range (ASC)  | `ZRANGE`                | `ZRANGE key start stop`              | Get elements (low → high score)  | Lowest scores                 |
| 📤 Get Range (DESC) | `ZREVRANGE`             | `ZREVRANGE key start stop`           | Get elements (high → low score)  | Top 10 users 🔥               |
| 📊 With Scores      | `ZRANGE ... WITHSCORES` | `ZRANGE key 0 -1 WITHSCORES`         | Return values + scores           | Show leaderboard with points  |
| 🏆 Rank (ASC)       | `ZRANK`                 | `ZRANK key value`                    | Get rank (low → high)            | Position of user              |
| 🥇 Rank (DESC)      | `ZREVRANK`              | `ZREVRANK key value`                 | Get rank (high → low)            | Top ranking position          |
| 🔢 Count All        | `ZCARD`                 | `ZCARD key`                          | Total elements count             | Total users                   |
| 🎯 Get Score        | `ZSCORE`                | `ZSCORE key value`                   | Get score of element             | User points                   |
| ❌ Remove            | `ZREM`                  | `ZREM key value`                     | Remove element                   | Delete user                   |
| 🧹 Remove by Score  | `ZREMRANGEBYSCORE`      | `ZREMRANGEBYSCORE key min max`       | Delete by score range            | Remove old timestamps         |
| 🧹 Remove by Rank   | `ZREMRANGEBYRANK`       | `ZREMRANGEBYRANK key start stop`     | Delete by rank                   | Keep top 100 only             |
| 🔍 Count in Range   | `ZCOUNT`                | `ZCOUNT key min max`                 | Count elements in score range    | Users in score range          |
| 🔎 Range by Score   | `ZRANGEBYSCORE`         | `ZRANGEBYSCORE key min max`          | Get elements by score            | Time-based queries            |
| 🔄 Union            | `ZUNIONSTORE`           | `ZUNIONSTORE dest numkeys key1 key2` | Merge multiple ZSETs             | Combined leaderboard          |
| 🔗 Intersection     | `ZINTERSTORE`           | `ZINTERSTORE dest numkeys key1 key2` | Common elements                  | Common active users           |
| ⏱️ Pop Min          | `ZPOPMIN`               | `ZPOPMIN key`                        | Remove lowest score              | Job queue (oldest first)      |
| ⏱️ Pop Max          | `ZPOPMAX`               | `ZPOPMAX key`                        | Remove highest score             | Priority queue                |
| ⌛ Blocking Pop      | `BZPOPMIN`              | `BZPOPMIN key timeout`               | Wait + pop min                   | Worker queue                  |
| ⌛ Blocking Pop      | `BZPOPMAX`              | `BZPOPMAX key timeout`               | Wait + pop max                   | Real-time jobs                |



| Command          | Meaning                         | Code Example                                  |
| ---------------- | ------------------------------- | --------------------------------------------- |
| zAdd             | Add member with score           | `zAdd(key, [{ score: 100, value: "user1" }])` |
| zIncrBy          | Increment score of member       | `zIncrBy(key, 10, "user1")`                   |
| zRange           | Get elements (low → high score) | `zRange(key, 0, -1)`                          |
| zRevRange        | Get elements (high → low score) | `zRange(key, 0, -1, { REV: true })`           |
| zRangeWithScores | Get elements with scores        | `zRange(key, 0, -1, { WITHSCORES: true })`    |
| zRank            | Get rank (ascending)            | `zRank(key, "user1")`                         |
| zRevRank         | Get rank (descending)           | `zRevRank(key, "user1")`                      |
| zScore           | Get score of member             | `zScore(key, "user1")`                        |
| zCard            | Get total members count         | `zCard(key)`                                  |
| zRem             | Remove member                   | `zRem(key, "user1")`                          |
| zRemRangeByScore | Remove by score range           | `zRemRangeByScore(key, 0, 100)`               |
| zRemRangeByRank  | Remove by rank                  | `zRemRangeByRank(key, 0, 10)`                 |
| zCount           | Count members in score range    | `zCount(key, 0, 100)`                         |
| zRangeByScore    | Get members by score range      | `zRangeByScore(key, 0, 100)`                  |
| zUnionStore      | Union multiple ZSETs            | `zUnionStore(dest, [key1, key2])`             |
| zInterStore      | Intersection of ZSETs           | `zInterStore(dest, [key1, key2])`             |
| zPopMin          | Remove lowest score element     | `zPopMin(key)`                                |
| zPopMax          | Remove highest score element    | `zPopMax(key)`                                |
| bzPopMin         | Blocking pop (min)              | `bzPopMin(key, timeout)`                      |
| bzPopMax         | Blocking pop (max)              | `bzPopMax(key, timeout)`                      |
