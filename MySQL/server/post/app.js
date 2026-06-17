import express from 'express';
import router from './router/routes.js';
import { createTables } from './model/student.js';
import { createmessage } from './model/message.chat.js';

const app = express();
app.use(express.json());

const start = async () => {
  try {
    // 1. USERS FIRST
    await createTables();


    // // // 2. MESSAGES SECOND
    // await createmessage();
    app.use(router);

    const PORT = 3000;
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );

  } catch (error) {
    console.log(error);
  }
};

start();