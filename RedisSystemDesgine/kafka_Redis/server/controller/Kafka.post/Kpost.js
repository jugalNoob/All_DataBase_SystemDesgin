import { sendMessage } from "../../Kafka/Producer/pro.js";

export const kafka_post = async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = {
      name,
      email
    };

    await sendMessage("signUp_user", user);

    return res.status(201).json(user);

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Kafka message failed",
      error: error.message
    });
  }
};