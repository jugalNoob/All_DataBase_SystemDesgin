// start Index important ------------------->>>
userSchema.index({ email: 1, age: 1 });




// Already created automatically because unique:true
userSchema.index({ email: 1 });

// Find active users
userSchema.index({ "updateUser.status": 1 });

// Find blocked users
userSchema.index({ "updateUser.blockedUntil": 1 });

// Find users by last update/login time
userSchema.index({ lastUpdateDate: -1 });

// If you often search by email and status together
userSchema.index({
    email: 1,
    "updateUser.status": 1
});