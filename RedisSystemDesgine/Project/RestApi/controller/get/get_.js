import { test_quary } from './quary/1.frst.js';
import { mongofind } from './findUser/find.js';
import {offset_mongo} from './pagination/offset.js'
import { cryptoimp, Compare } from "./Etag/storng.etag.js";
import {getCache} from './Cache/redis_Cache.js'
import { setCache} from './Cache/redis_Cache.js'
import {cacheTTL} from './jitter/jitter.js'
import { acquireLock} from './Lock/acquireLock .js'


export const getuser = async (req, res) => {

    try {

        
      


        const clientETag = req.get("If-None-Match");

        const build = test_quary(req);

        const { page, limit } = offset_mongo(
            req.query.page,
            req.query.limit
        );

        const off = (page - 1) * limit;

        const key =
            `page:${page}:limit:${limit}:build:${JSON.stringify(build)}`;


        // =========================
        // 1. CACHE CHECK
        // =========================

        let cacheData = await getCache(key);

        if (cacheData) {

            console.log("CACHE HIT");

            const etag = cryptoimp(cacheData);

            if (Compare(clientETag, etag)) {
                console.log('cache e tag hit')
                return res.status(304).send();
            }

            res.set("ETag", etag);

            return res.status(200).json(cacheData);
        }


        // =========================
        // 2. CACHE MISS
        // =========================

        console.log("CACHE MISS");


        // =========================
        // 3. TRY LOCK
        // =========================

        const { acquired, lockKey } =
            await acquireLock(key);


        // =========================
        // 4. GOT LOCK
        // =========================

        if (acquired) {

            console.log("LOCK ACQUIRED");

            try {

                // IMPORTANT:
                // Check cache again after getting lock.
                // Another request may have populated it
                // before we got here.

                cacheData = await getCache(key);

                if (cacheData) {

                    console.log("CACHE FILLED BY ANOTHER REQUEST");

                    const etag = cryptoimp(cacheData);

                    if (Compare(clientETag, etag)) {
                        return res.status(304).send();
                    }

                    res.set("ETag", etag);

                    return res.status(200).json(cacheData);
                }


                // =========================
                // 5. MONGODB
                // =========================

                const userfind = await mongofind(
                    build,
                    off,
                    limit
                );


                let offset = false;

                if (userfind.length > limit) {

                    userfind.pop();

                    offset = true;
                }


                const responseData = {
                    userfind,
                    offset
                };


                // =========================
                // 6. SET CACHE
                // =========================
          let ttls=cacheTTL()
                await setCache(
                    key,
                    ttls,
                    responseData
                );


                // =========================
                // 7. ETAG
                // =========================

                const etag = cryptoimp(responseData);

                res.set("ETag", etag);

                return res.status(200).json(responseData);


            } finally {

                // // ALWAYS RELEASE LOCK
                // await releaseLock(lockKey);

                console.log("LOCK RELEASED");
            }
        }


        // =========================
        // 8. DIDN'T GET LOCK
        // =========================

        console.log("WAITING FOR CACHE");
const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

        await sleep(100);


        // Try Redis again
        cacheData = await getCache(key);


        if (cacheData) {

            console.log("CACHE AVAILABLE AFTER WAIT");

            const etag = cryptoimp(cacheData);

            if (Compare(clientETag, etag)) {
                return res.status(304).send();
            }

            res.set("ETag", etag);

            return res.status(200).json(cacheData);
        }


        // Cache still isn't available
        return res.status(503).json({
            message: "Please retry"
        });


    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};