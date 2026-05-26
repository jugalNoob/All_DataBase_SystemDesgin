const userSchema = new Schema({
  name: String,
  email: String,
  password: String,
  age: Number,
  isActive: { type: Boolean, default: true }
});

// Instance method
userSchema.methods.getInfo = function() {
  return `${this.name} (${this.email})`;
};

// Static method
userSchema.statics.findActive = function() {
  return this.find({ isActive: true });
};

// Pre save hook
userSchema.pre('save', function(next) {
  this.name = this.name.toUpperCase();
  next();
});

// Post save hook
userSchema.post('save', function(doc) {
  console.log('User saved:', doc.name);
});

const User = mongoose.model('User', userSchema);
