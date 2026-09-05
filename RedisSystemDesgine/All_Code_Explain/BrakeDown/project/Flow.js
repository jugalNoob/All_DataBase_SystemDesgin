                    Redis GET
                       |
              +--------+--------+
              |                 |
           MISS              EXISTS
              |                 |
         DB query          check expiresAt
              |                 |
          save cache       +----+----+
              |            |         |
              |          FRESH      STALE
              |            |         |
              |         return      return
              |         cache       old cache
              |                       |
              |                  background
              |                   refresh
              |                       |
              +-----------------------+



              ::: SWR WITH lock :::::::::


                               Request
                    |
                    ↓
                 Redis
                    |
          +---------+---------+
          |                   |
       FRESH                STALE
          |                   |
       return            return stale data
                              |
                              ↓
                       Try Redis Lock
                              |
                   +----------+----------+
                   |                     |
                Lock OK              Lock exists
                   |                     |
                   ↓                     ↓
              DB refresh            Do nothing
                   |
                   ↓
              Update Redis
                   |
                   ↓
             Delete/expire lock


                          STALE CACHE
                  |
                  ↓
        Return stale immediately
                  |
                  ↓
            SET NX lock
             /       \
          success    failed
            |          |
            ↓          ↓
       query DB      stop
            |
            ↓
       update cache
            |
            ↓
       release lock