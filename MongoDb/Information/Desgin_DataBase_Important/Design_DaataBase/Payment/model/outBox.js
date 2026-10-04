
import mongoose from "mongoose";

const outboxSchema = new mongoose.Schema(
  {
    eventType: {
      type: String,
      required: true,
    },

    payload: {
      type: Object,
      required: true,
    },

    status: {
      type: String,
      enum: ["PENDING", "PROCESSING", "SENT", "FAILED"],
      default: "PENDING",
    },

    retryCount: {
      type: Number,
      default: 0,
    },

    nextRetryAt: {
      type: Date,
      default: Date.now,
    },

    processAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const Outbox = mongoose.model("Outbox", outboxSchema);





// CREATE TABLE outbox (
//     id SERIAL PRIMARY KEY,

//     event_type VARCHAR(255) NOT NULL,

//     payload JSONB NOT NULL,

//     status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
//         CHECK (status IN ('PENDING', 'PROCESSING', 'SENT', 'FAILED')),

//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

//     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );

