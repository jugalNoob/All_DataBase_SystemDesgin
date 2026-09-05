Schema     → structure/rules
Model      → interacts with MongoDB collection
Embedded Schema → nested structure inside another document


const updateUserSchema 
= new mongoose.Schema({ 
    click: { type: Number, default: 0 }
    , timer: { type: Date, default: Date.now } }
); 



const studentSchema = new
 mongoose.Schema({ name: 
    { type: String, maxlength: 10 },
     email: { type: String, maxlength: 10 

     }, password: { type: Number, min: 0,
         max: 10 }, updatePassword:
          { type: updateUserSchema, 
            default: () => ({}) } });
             const Student =
              mongoose.model("Student",
                 studentSchema);