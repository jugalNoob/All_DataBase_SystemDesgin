import express from 'express'
import router from './routers/router.js'
import { connectMongo} from './db/conn.js'
import { errorMiddleware } from './Global Error/explain.js'
const app=express()

app.use(express.json())

await connectMongo()

app.use(errorMiddleware)

app.use(router)

const port=9000

app.listen(port , ()=>{
    console.log(port)
})