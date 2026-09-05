Game Starts

        │
        ▼
ZADD
Add Players

        │
        ▼
Leaderboard

Amit   200
Rahul  150
Jugal  100

        │
        ├─────────────► ZSCORE
        │               Get Jugal's score
        │
        ├─────────────► ZRANK
        │               Lowest ranking
        │
        ├─────────────► ZREVRANK
        │               Highest ranking
        │
        ├─────────────► ZRANGE
        │               Top players
        │
        ├─────────────► ZINCRBY
        │               User wins points
        │
        ├─────────────► ZCOUNT
        │               Count players in score range
        │
        └─────────────► ZREM
                        Remove player