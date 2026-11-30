
//ArrayObject Indexing  --All Index 
studentSchema.index({ "arrobjec.student_1.name": 1 });

// ArrayObject With seconf Object Index 

// Array / nested object index
updateUserSchema.index({
  "arrobjec.student_1.name": 1
});




// Single Index 
studentSchema.index({ name: 1 });

// 2. Compound index
studentSchema.index({ name: 1, email: 1, age: 1 });

// 3. Unique index
studentSchema.index({ email: 1 }, { unique: true });

// 4. Single-field index
studentSchema.index({ age: 1 });


// 4.Sparse  
studentSchema.index({ email: 1 } , {Sparse :true});

