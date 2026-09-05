let redis;
// import    refreshUserCache from 'redis'

const { json } = require("express");


// import { refreshUserCache } from "./refreshUserCache.js";
// import { json } from 'node:stream/consumers';
// import { cache } from 'react';

// function test(){

// }

import crypto from "crypto";

function test(){
    let key='jugal'

    let lock_key=key
    let cache=redis.get(key)

    if(cache){
        resizeBy.sen(JSON.parse(cache))
    }



    let lock=redis.setEx(lock_key , 'NX' , 'EX' , 10)

    if(lock){

        try {
            
            let st=await finds.find()
            redis.setEx(key , 45 , st)
        } finally{
            redis.del(lock)
            
        }
    }


    await sleep(1000)

    let cache=redis.get(key)

    if(cache){
        resizeBy.sen(JSON.parse(cache))
    }


}