:::::::::::::Pre :::::::::::::::::::::

userSchema.pre("save", async function (next) {
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

userSchema.pre("save", function (next) {
  this.lastUpdateDate = new Date();
  next();
});
