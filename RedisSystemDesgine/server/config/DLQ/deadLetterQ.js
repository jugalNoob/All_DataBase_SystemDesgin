import { Queue } from "bullmq";
import connection from "./redisConnection.js";

const deadLetterQueue = new Queue("send-welcome-email:DLQ", {
  connection
});

export default deadLetterQueue;


