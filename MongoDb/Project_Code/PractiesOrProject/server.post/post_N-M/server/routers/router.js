import express from 'express'
const router=express.Router()


/// Important ::::::::::::::::::::::::::::::::::::::::::
// import {getUser}  from '../controller/Get/ChatApp.js'
// import { createUser} from '../controller/post/user_name.js'
// import {sendMessage} from '../controller/post/user_messPost.js'
// import  {createOrder}  from '../controller/post/user_post.js'
// import { createname} from '../controller/post/user_name.js'
// import { getOrdersByUser } from '../controller/Get/user_get.js'

// import {userid} from '../controller/post/1m_handle/users.js'
//  import {login} from '../controller/post/1m_handle/login/login.js'
// import { createOrder } from "../controller/post/Bulk/Bulk_Inter.js";
//Post Handle Important ::::::::::::::::::::::





// router.post('/signup' , userid)
// router.post('/login' , login)
// router.post("/createOrder", createOrder);


// router.post('/order' , createUser)
// router.post('/messsage' , sendMessage)


// Get Handle Important ::::::::::::::::::::::::
// router.post('/name' ,  createname)
// router.get('/get' , getUser)



//1 Login :::::::::::::::::::::::
import {logins} from '../controller/login/simple.js'
router.post('/login' , logins)
//2 Sigin :::::::::::::::::::::::::

import {createUser} from '../controller/post/user_name.js'
router.post('/sign' , createUser)


// 3 Find user Important 

import {finduser} from '../controller/Get/simple_find/finds.js'

router.get('/find' , finduser)


export default router