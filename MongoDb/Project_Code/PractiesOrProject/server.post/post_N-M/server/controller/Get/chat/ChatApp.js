import Message from '../../../model/Chat_Base/user_mess.js'
import User from '../../../model/Chat_Base/user_Info.js' // ✅ ADD THIS


// http://localhost:9000/get?userA=69d2713498bad4f3d8ddf405&userB=69d25b27399e146bb7b7ce3c

export const getUser = async (req, res) => {
  try {
    const { userA, userB } = req.query; // ✅ get from request

    const chats = await Message.find({
      $or: [
        { from: userA, to: userB },
        { from: userB, to: userA }
      ]
    })
      .populate("from", "name")
      .populate("to", "name")
      .sort({ createdAt: 1 });

    res.json(chats); // ✅ FIXED (you were sending messages ❌)
  } catch (error) {
    console.log(error);
  }
};


/// Simple user Check Informationm 
// 🚀 Step 4: Optimize Populate (Interview Level)
// 👉 Select only needed fields
// const messages = await Message.find()
//   .populate("from", "name email")
//   .populate("to", "name");


// 👉 Improves performance (VERY IMPORTANT)



// db.messages.aggregate([
//   {
//     $lookup: {
//       from: "users",          // collection name
//       localField: "from",     // message.from
//       foreignField: "_id",    // user._id
//       as: "fromUser"
//     }
//   },
//   {
//     $lookup: {
//       from: "users",
//       localField: "to",
//       foreignField: "_id",
//       as: "toUser"
//     }
//   }
// ])