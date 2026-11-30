import mongoose from "mongoose";

const ui = new mongoose.Schema({
  name: String,
  email: {
    type: String,
  },
password: {
    type: String,
  },
});




ui.post('save' , (doc)=>{

console.log(doc , 'form document data')

})

export const student=mongoose.model('Live' , ui)