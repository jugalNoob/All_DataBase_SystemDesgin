import mongoose from "mongoose";
import { number } from "zod";

const updateUserSchema = new mongoose.Schema({

    filname:String,
    


})


updateUserSchema.pre('save' , function(){
    this.name=Math.random()
})