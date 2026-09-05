userSchema.methods.myrandom = async function () {
  const randomAge = Math.floor(Math.random() * 1000);
this.yearOld = randomAge;
await this.save();
};


userSchema.methods.mysimple = async function () {
  this.lastUpdateDate = new Date();
  await this.save();
  console.log("Saved:", this.lastUpdateDate);
  return this.lastUpdateDate;
};