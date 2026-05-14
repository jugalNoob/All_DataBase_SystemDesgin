import emailQueue from "./emailQueue.js";

const now = () => new Date().toISOString();

const logQueueStats = async () => {
  const counts = await emailQueue.getJobCounts();

  console.log(
    `[${now()}] 📊 Waiting:${counts.waiting} Active:${counts.active} Completed:${counts.completed} Failed:${counts.failed}`
  );
};

// Clean only completed jobs every 1 min
const cleanCompleted = async () => {
  await emailQueue.clean(60000, 1000, "completed");
};

setInterval(logQueueStats, 5000);
setInterval(cleanCompleted, 60000);
