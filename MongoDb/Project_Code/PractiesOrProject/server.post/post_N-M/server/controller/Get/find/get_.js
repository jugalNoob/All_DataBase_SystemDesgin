import { User } from "../../model/mongodb/student.js"
import {test_quary} from './quary/1.frst.js'
export const getuser = async (req, res) => {
    try {
        // const {names, age, agegt, agelt } = req.query

  let build = test_quary(req)


let page = Math.max(Number(req.query.page) || 1, 1)
let limit = Math.min(Number(req.query.limit) || 10, 50)

let off=(page -1) * limit
   
const userfind = await User.find(build).skip(off).limit(limit+1)

    let offset=false

    if(userfind.length > limit){
       userfind.pop()
        offset=true
    }

        res.status(200).json({ userfind  , offset })

    } catch (error) {
        console.log(error)
    }
}