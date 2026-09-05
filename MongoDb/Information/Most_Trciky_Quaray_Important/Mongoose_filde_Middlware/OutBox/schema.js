const outboxSchema = new mongoose.Schema({
  string: String,

  process: {
    type: String,
    enum: ["pending", "processing", "complete", "error"],
    default: "pending"
  },

  count: {
    type: Number,
    default: 0
  }
});

const Outbox = mongoose.model("Outbox", outboxSchema);


async function outboxPattern() {
  try {

    // 1. Find one pending event
    const proc = await Outbox.findOneAndUpdate(
      { process: "pending" },
      {
        $set: { process: "processing" },
        $inc: { count: 1 }
      },
      { new: true }
    );

    // 2. No pending event
    if (!proc) {
      return;
    }

    // 3. Send event
    await sendEvent("xxx", proc.string);

    // 4. Event successfully sent
    await Outbox.updateOne(
      { _id: proc._id },
      {
        $set: { process: "complete" },
        $inc: { count: 1 }
      }
    );

  } catch (error) {

    // 5. Something failed
    await Outbox.updateOne(
      { process: "processing" },
      {
        $set: { process: "error" },
        $inc: { count: 1 }
      }
    );
  }
}


Understand the flow

Imagine your Outbox collection contains:

_id    string    process       count
1      User123   pending       0
2      User456   pending       0

The worker does:

             Outbox
                |
                ↓
          find pending
                |
                ↓
           processing
                |
                ↓
          sendEvent()
           /       \
        success    error
          |          |
          ↓          ↓
      complete     error
      
Why pending → processing?

This is important.

You don't want two workers to both process the same event.