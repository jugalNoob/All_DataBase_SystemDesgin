const ui = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true
  },
  password: {
    type: String,
    select: false
  },

  array: [String],

  arrayobject: [
    {
      main: String,
      school: {
        type: Number,
        default: 0
      }
    }
  ]
});

ui.index({ name: 1 });                         // Single
ui.index({ email: 1 } , {unique:true});                        // Single
ui.index({ name: 1, email: 1 });               // Compound
ui.index({ array: 1 });                        // Multikey
ui.index({ "arrayobject.main": 1 });           // Multikey + nested field