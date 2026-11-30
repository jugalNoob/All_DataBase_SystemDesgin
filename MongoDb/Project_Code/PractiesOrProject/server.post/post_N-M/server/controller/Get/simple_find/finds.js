
import  { User  } from '../../../model/restapi/rest.js'


//Url single Hoobiess array http://localhost:9000/find?page=2&limit=10&hobbiess=port single

// double http://localhost:9000/find?hobbiess=port,bypass 





export const finduser=async(req,res)=>{
    try {



             const {names, age, agegt, agelt , hobbiess } = req.query
       let filter = {}

        if (age) {
            filter = {
                age: Number(age)
            }
        } 
        else if (agegt && agelt) {
            filter = {
                age: {
                    $gte: Number(agegt),
                    $lte: Number(agelt)
                }
            }
        } 
        else if (agegt) {
            filter = {
                age: {
                    $gte: Number(agegt)
                }
            }
        } 
        else if (agelt) {

            filter = {
                age: {
                    $lte: Number(agelt)
                }
                }

                
            
        }


    else if (names) {
    filter = {
        Fullname: {
            $regex: `^${names}`,
            $options: "i"
        }
    }
}


  else if (hobbiess) {
            filter = {
                hobbies: {
                    $all: hobbiess.split(",")
                }
                }
        }



let page = Math.max(Number(req.query.page) || 1, 1)
let limit = Math.min(Number(req.query.limit) || 10, 50)

let skip=(page -1) * limit
   


        const findusers=await User.find(filter).skip(skip).limit(limit+1)
        
        res.status(201).json(findusers)
        
    } catch (error) {
        
        console.log(error)
    }
}