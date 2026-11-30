import express from 'express'
import {getuser} from '../controller/get/get_.js'
import {postusers} from '../controller/post/idepmot/Id.js'
import { streamredis} from '../controller/post/stream_redis/xadd.js'
export const router=express.Router()

router.post('/post' , postusers)
router.post('/stream' , streamredis)
router.get('/get' , getuser)


