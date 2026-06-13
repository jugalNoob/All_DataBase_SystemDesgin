import Student from './student.js';
import redis from './redis.js';
import background from './background.js';

const restapi = async (req, res) => {
  try {
    const key = 'students';




    const cacheData = await redis.get(key);

    if (cacheData) {
      return res.json(JSON.parse(cacheData));
    }

    const students = await Student.find();

    await redis.setEx(
      key,
      60,
      JSON.stringify(students)
    );

    return res.json(students);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

export default restapi;