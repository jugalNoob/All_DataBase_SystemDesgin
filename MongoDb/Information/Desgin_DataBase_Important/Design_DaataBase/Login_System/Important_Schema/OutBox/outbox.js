import mongoose from "mongoose";

const outboxSchema = new mongoose.Schema(
  {
    eventType: {
      type: String,
      required: true,
      default:'EventTraget'
    },

    payload: {
      type: Object,
      required: true
    },

    status: {
      type: String,
      enum: [
        "PENDING",
        "PROCESSING",
        "SENT",
        "ERROR",
      ],
      default: "PENDING"
    },

    retryCount: {
      type: Number,
      default: 0
    },


processCount:{
        type: Number,
      default: 0
},

CompleteCount:{
        type: Number,
      default: 0
},

errorCount:{
    type: Number,
    default: 0
},


processingStartedAt: {
      type: Date
    },

    processedAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);


export const outbox=new mongoose.model(
"Outboxes", outboxSchema
);
