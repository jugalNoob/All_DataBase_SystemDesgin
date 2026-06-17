
import express from 'express'

const router = express.Router();
import { getsearch} from '../Controller/Aggreatetion/Get.js'

import {user_from} from '../Controller/POST/Post.Simple.js' 
import  {user_update } from '../Controller/Update/Update.One.js'
import {getOffset} from '../Controller/Get/get.Offset.js'
import { cursor} from '../Controller/Get/Get.Couser.js'


/// Aggregation searching Database /////////////////
router.get('/searching' , getsearch)




router.post('/form' , user_from)
router.get('/offset' ,getOffset)
router.get('/cursor' , cursor)
router.patch('/update' , user_update)


export default router