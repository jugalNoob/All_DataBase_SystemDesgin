import express from 'express'
import connectDB from './config/db/conn.js'
import router from './router/routes.js'




const app=express()


let port=9000






app.use(express.json())

app.use(router)

connectDB()

app.listen(port , ()=>{
    console.log(port)
})