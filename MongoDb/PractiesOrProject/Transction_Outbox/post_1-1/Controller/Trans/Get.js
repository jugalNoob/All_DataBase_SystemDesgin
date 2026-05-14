import mongoose from "mongoose";
import Outbox from "../../../models/OutBox.js";
import emailQueue from "../../../queues/sendMail_queue.js";
import connectDB from "../../../db/conn.js";

let isProcessing = false;

export const processOutbox = async () => {
  if (isProcessing) return;
  isProcessing = true;

  try {
    while (true) {

      const event = await Outbox.findOneAndUpdate(
        { status: "PENDING" },
        { $set: { status: "PROCESSING" } },
        { new: true, sort: { createdAt: 1 } }
      );

      // ✅ No event → stop loop
      if (!event) break;

      try {

        switch (event.eventType) {

          case "USER_SIGNUP":

            // ✅ Send to BullMQ
            await emailQueue.add(
              "send-welcome-email",
              event.payload,
              {
                jobId: event._id.toString(), // idempotency
                removeOnComplete: true
              }
            );

            break;

          default:
            console.log("⚠️ Unknown event:", event.eventType);
        }

        console.log("✅ Event processed:", event.eventType);

        await Outbox.updateOne(
          { _id: event._id },
          { $set: { status: "SENT" } }
        );

      } catch (err) {

        console.error("❌ Event failed:", err.message);

        await Outbox.updateOne(
          { _id: event._id },
          { $set: { status: "FAILED" } }
        );
      }
    }

  } finally {
    isProcessing = false;
  }
};

// 🚀 Init
await connectDB();


import connectDB from "../../../db/conn.js";

await connectDB();

setInterval(processOutbox, 5000);
