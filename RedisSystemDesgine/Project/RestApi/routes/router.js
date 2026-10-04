import express from 'express'
import {getuser} from '../controller/get/get_.js'
import {postusers} from '../controller/post/idepmot/Id.js'
export const router=express.Router()

router.post('/post' , postusers)
router.get('/get' , getuser)


