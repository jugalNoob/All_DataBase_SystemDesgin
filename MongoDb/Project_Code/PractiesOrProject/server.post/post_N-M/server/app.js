import express from "express";
// import cors from "cors";
import {connectMongo} from './db/conn.js'
import  router  from "./routers/router.js";

export const app = express();



app.use(express.json());

app.use(router);
await connectMongo()

app.listen(9000 , ()=>{
    console.log(9000)
})