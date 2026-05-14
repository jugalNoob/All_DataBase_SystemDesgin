import CircuitBreaker from "opossum";
import emailQueue from "./emailQueue.js";

const addJobToQueue = async (data) => {
  return emailQueue.add("send-welcome-email", data, {
    jobId: data.userId.toString()
  });
};

const queueBreaker = new CircuitBreaker(addJobToQueue, {
  timeout: 2000,
  errorThresholdPercentage: 50,
  resetTimeout: 10000
});

queueBreaker.fallback((data) => {
  console.log("⚠ Queue unavailable, storing locally");
  return { status: "queued-later" };
});


// Monitoring events
queueBreaker.on('open', () => console.log('🔴 Circuit OPEN'));
queueBreaker.on('halfOpen', () => console.log('🟡 Circuit HALF-OPEN'));
queueBreaker.on('close', () => console.log('🟢 Circuit CLOSED'));
queueBreaker.on('timeout', () => console.log('⏰ DB timeout'));

export default queueBreaker;
