import mongoose from "mongoose";


// ::::::::::::::   Updater Users 


const Updateusers = new mongoose.Schema(
  {
    updateUser: [
      {
        failedAttempts: {
          type: Number,
          default: 0
        },

        blockedUntil: {
          type: Date,
          default: null
        },

        process: {
          type: String,
          enum: ["PENDING", "ERROR", "COMPLETED"],
          default: "PENDING"
        },

        status: {
          type: String,
          enum: ["INACTIVE", "ACTIVE"],
          default: "INACTIVE"
        },

        updateCount: {
          type: Number,
          default: 0
        }
      }
    ],

    lastUpdateDate: {
      type: Date,
      default: null
    }
  },
  { _id: false } // optional
);



//:::::::::::::::::::::::::::::::::::::::::::

const updateUsersSchema = new mongoose.Schema(
  {
    updateUsermain: [Updateusers],

    lastUpdateDate: {
      type: Date,
      default: null,
    },
  },
  { _id: false }
);


// ---:::::::::::::::::::  Token Users   :::::::::::::::::::::::::::::

const tokenSchema = new mongoose.Schema(
  {
    token: String,
    date: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const userTokensSchema = new mongoose.Schema(
  {
    isAdmin: {
      type: Boolean,
      default: false
    },

    tokens: [tokenSchema],

    refreshTokens: [tokenSchema],

    adminMains: [tokenSchema],

    yearOld: Number
  },
  { _id: false }
);


// --->>> ::::::::::::::::::  Main Schema   ::::::::::::::::::::::::

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    formSubmitTime: {
      type: Date,
      default: Date.now
    },

    updateusers: updateUsersSchema,
    usertokens: userTokensSchema,
  },
  {
    optimisticConcurrency: true,
    versionKey: "__v"
    // timestamps: true
  }
);

export const User = mongoose.model("Live", userSchema);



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