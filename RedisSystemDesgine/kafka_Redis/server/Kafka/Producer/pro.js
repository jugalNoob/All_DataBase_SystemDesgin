
import {kafka  } from '../../config/Kafka.Client/client.js'

let producer; // Single instance


export async function initProducer() {
  try {
    producer = kafka.producer();
    await producer.connect();
    console.log("✅ Kafka Producer connected successfully GetUser  Infomration ");
  } catch (error) {
    console.error("❌ Error initializing Kafka Producer:", error);
  }
}





export async function sendMessage(topic, messageObj, key = null) {
  try {
    if (!producer) throw new Error("Kafka producer is not initialized.");

    const kafkaKey = key || messageObj.email || "default-key";

    await producer.send({
      topic,
      messages: [
        {
          key: kafkaKey,
          value: JSON.stringify(messageObj),
        },
      ],
    });
console.log(`📩 Sent to "${topic}":`)
    console.log(`📩 Sent to "${topic}":`, messageObj);
  } catch (error) {
    console.error("❌ Kafka send error:", error.message || error);
    throw error;
  }
}


/**
 * Disconnect Kafka producer gracefully
 */
async function disconnectProducer() {
  try {
    if (producer) {
      await producer.disconnect();
      console.log("✅ Kafka Producer disconnected successfully");
    }
  } catch (error) {
    console.error("❌ Error disconnecting Kafka Producer:", error.message || error);
  }
}

// Graceful shutdown on Ctrl+C
process.on("SIGINT", async () => {
  await disconnectProducer();
  process.exit(0);
});



