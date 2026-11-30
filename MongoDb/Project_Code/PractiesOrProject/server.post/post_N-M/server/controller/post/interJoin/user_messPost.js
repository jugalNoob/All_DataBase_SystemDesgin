import Message from "../../../model/Chat_Base/user_mess.js";
import mongoose from "mongoose";


// import mongoose from "mongoose";
// import Message from "./message.js";

export const sendMessage = async (req, res) => {
  try {
    const { from, to, message } = req.body;

    // 1. Validation
    if (!from || !to || !message) {
      return res.status(400).json({ message: "All fields required" });
    }


   

    if (
      !mongoose.Types.ObjectId.isValid(from) ||
      !mongoose.Types.ObjectId.isValid(to)
    ) {
      return res.status(400).json({ message: "Invalid IDs" });
    }



    const newMessage = await Message.create(
  [
    {
      from,
      to,
      message,
    },
  ],
  {
    writeConcern: {
      w: 1,
      wtimeout: 2000,
    },
  }
);

res.status(201).json(newMessage[0]);



// shiples desgin alliw

    // 2. Save Message
    // const newMessage = await Message.create({
    //   from,
    //   to,
    //   message,
    // } );

 


    res.status(201).json({
      success: true,
      data:  newMessage,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// {
//   "from": "65f1a2b3c4d5e6f7a8b9c0d1",
//   "to": "65f1a2b3c4d5e6f7a8b9c0d2",
//   "message": "Hello bro!"
// }
