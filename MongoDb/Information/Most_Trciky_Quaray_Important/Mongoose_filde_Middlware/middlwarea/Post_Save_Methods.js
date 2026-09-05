Yes — you're now showing three different Mongoose concepts: an instance method, pre("save"), and post("save").

There are a few naming/syntax corrections.

1. Instance method
studentSchema.methods.users = function () {
  this.number = Math.random() * 45;
  return this.save();
};

Then:

const student = new Student({
  name: "Jugal"
});

await student.users();

Here this means the current Student document.

student.users()
      ↓
this.number = random number
      ↓
this.save()
      ↓
pre("save")
      ↓
MongoDB save
      ↓
post("save")
2. pre("save")
studentSchema.pre("save", function (next) {
  this.number = Math.random() * 45;

  next();
});

This runs before the document is saved.

For example:

await student.save();

Flow:

save()
 ↓
pre save
 ↓
number is changed
 ↓
next()
 ↓
MongoDB save
3. post("save")
studentSchema.post("save", function (doc) {
  console.log(doc);
});

This runs after the document has been saved successfully.