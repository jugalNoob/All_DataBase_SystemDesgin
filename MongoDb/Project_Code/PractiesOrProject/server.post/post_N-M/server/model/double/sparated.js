const updateUserSchema 
= new mongoose.Schema({ 
    click: { type: Number, default: 0 }
    , timer: { type: Date, default: Date.now } }
); 