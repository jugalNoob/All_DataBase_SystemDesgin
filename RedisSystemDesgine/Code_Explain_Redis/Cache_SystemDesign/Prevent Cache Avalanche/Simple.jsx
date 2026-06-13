
          const ttl = 300 + Math.floor(Math.random() * 60);

               await redis.set(cacheKey, JSON.stringify(finalData), "EX", ttl);
                    l1Cache.set(cacheKey, finalData, 60);