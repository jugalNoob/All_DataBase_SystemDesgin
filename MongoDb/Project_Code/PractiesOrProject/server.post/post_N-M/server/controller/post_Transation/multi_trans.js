import mongoose from "mongoose";
// import { WriteConcernError } from "mongodb";
import User from "../../model/Chat_Base/user_Info.js";
import Outbox from "./post.js"; // Outbox model


export const createUser = async (req, res) => {

const session=new mongoose.startSession() 

  try {

    const {name , email}=req.body

  const user = await User.create(
    [{ name, email }],
    { writeConcern: { w: "majority", wtimeout: 2000 } },
    {session}
  );


  
   await Outbox.create(
    [
      {
        eventType: "USER_SIGNUP",
        payload: {
          userId: user[0]._id,
          Username:user[0].name,
          email,
        },
        status: "PENDING",
      },
    ],
    {
      session,
      writeConcern: {
        w: "majority",
        wtimeout: 5000,
      },
    }
  );


    await session.commitTransaction();


  res.status(201).json({
    message: "User created",
    user: user[0]
  });

} catch (error) {

  // 🔥 Duplicate Key Error
  if (error.code === 11000) {
    return res.status(400).json({ message: "Email already exists" });
  }

      await session.abortTransaction();
  // 🔥 Write Concern Error (MongoDB level)
  if (error?.writeConcernErrors?.length > 0) {
    console.error("WriteConcernError:", error.writeConcernErrors);

    return res.status(500).json({
      message: "Write concern failed (replication issue)",
    });
  }

  // 🔥 Generic Error
  console.error(error);
  res.status(500).json({ message: "Server Error" });
}finally {
    session.endSession();
  }
};
