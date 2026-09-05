Final picture

Your pattern is:

                 Redis
                   │
             products exists?
              /           \
            YES            NO
             ↓              ↓
        return cache    Try NX lock
                           │
                    ┌──────┴──────┐
                   YES             NO
                    ↓              ↓
               MongoDB         Wait/check
                    ↓              ↓
              Set cache       Get cache
                    ↓
              Delete lock

So remember:

NX + EX lock is not a "deduplicated key forever."

It is a temporary lock:

NX → only one request gets the lock
EX → lock automatically dies if something goes wrong
DEL → release it when work finishes

And your products key is a cache, which independently expir



                    Redis
                      ↓
             products:phone exists?
                /             \
              YES              NO
               ↓                ↓
          return cache       NX lock
                                ↓
                         lock available?
                           /          \
                         YES           NO
                          ↓             ↓
                     MongoDB        wait/check
                          ↓
                  save cache 60s
                          ↓
                    delete lock