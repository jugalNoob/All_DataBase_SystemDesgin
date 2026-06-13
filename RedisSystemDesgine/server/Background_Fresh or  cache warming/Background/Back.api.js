import Student from './student.js';
import redis from './redis.js';
import cron from 'node-cron';




const background = async () => {
  try {
    const key = 'students';

    const students = await Student.find();

    await redis.setEx(
      key,
      60,
      JSON.stringify(students)
    );

    console.log('Background cache refreshed');
  } catch (err) {
    console.error(err);
  }
};

setImmediate(() => {
  background();
} ,20000);




cron.schedule('0 9 * * *', async () => {
  await background();
});

export default background;