import express from 'express'
const router=express.Router()

import {getUser}  from '../controller/Get/ChatApp.js'
import { createUser} from '../controller/post/user_name.js'
import {sendMessage} from '../controller/post/user_messPost.js'
// import  {createOrder}  from '../controller/post/user_post.js'
// import { createname} from '../controller/post/user_name.js'
// import { getOrdersByUser } from '../controller/Get/user_get.js'

router.post('/order' , createUser)
router.post('/messsage' , sendMessage)
// router.post('/name' ,  createname)
router.get('/get' , getUser)
export default router