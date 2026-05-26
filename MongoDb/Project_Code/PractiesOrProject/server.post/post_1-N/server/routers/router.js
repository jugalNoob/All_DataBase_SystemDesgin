import express from 'express'
const router=express.Router()
import  {createOrder}  from '../controller/post/user_post.js'
import { createname} from '../controller/post/user_name.js'
import { getOrdersByUser } from '../controller/Get/user_get.js'

// --- Post layer ---------------->>
import { createUser } from "../controller/post/user_class.js";
import { asyncHandler } from "../utils/asyncHandler.js";

router.post('/user', asyncHandler(createUser));



router.post('/order' , createOrder)
router.post('/name' ,  createname)
router.get('/get' , getOrdersByUser)
export default router