import { logins } from "../../../model/login/student.js";

export const objectfind = async (req, res) => {
  try {
    const { timer, hours } = req.query;

    const users = await logins.find({
      [`${timer}.hours`]: { $gte: Number(hours) }
    });

    res.json(users);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// http://localhost:9000/objectfind?hours=5