import { student } from "../../model/student.js"


export const Posts=('/sign',async(req,res)=>{
  try {
  let {name , email ,password}=req.body

  const crea=await student.create({name , email ,password})
  console.log(crea)
  res.send(crea)
  } catch (error) {
    console.log(error)
  }
})
