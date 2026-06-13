Application Start
      |
      v
Background Job
      |
      v
MongoDB
      |
      v
Redis Cache
      |
      v
User Request
      |
      v
Read from Redis (fast)




                Background Job
                      |
                      v
                 MongoDB
                      |
                      v
              Redis("students")
                      ^
                      |
User ---> API --------+
         |
         v
   redis.get("students")
         |
    Cache Hit?
      /     \
    Yes      No
    |         |
    v         v
 Response   MongoDB
                |
                v
             Redis
                |
                v
            Response