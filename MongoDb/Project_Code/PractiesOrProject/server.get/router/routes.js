
import express from 'express'

const router = express.Router();
// import { getsearch} from '../Controller/Aggreatetion/Get.js'

import {user_from} from '../Controller/POST/Post.Simple.js' 
import  {user_update } from '../Controller/Update/Optimistic Concurrency/Update.One.js'
import {advance_update} from '../Controller/Update/Adavance_Update/Adavance.js'
// import {getOffset} from '../Controller/Get/get.Offset.js'
// import { cursor} from '../Controller/Get/Get.Couser.js'


/// Aggregation searching Database /////////////////
// router.get('/searching' , getsearch)




router.post('/form' , user_from)
// router.get('/offset' ,getOffset)
// router.get('/cursor' , cursor)
router.patch('/update' , user_update)

// ------ Important ---------------><><><>

router.patch('/advance_update' , advance_update)


export default router