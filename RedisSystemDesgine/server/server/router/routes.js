import express from 'express'
import { Posts} from '../controller/post/post.js'
import {logins } from '../controller/login/login.js'
export const Rout=express.Router()

Rout.post('/sigin' , Posts)
Rout.post('/login' , logins)

