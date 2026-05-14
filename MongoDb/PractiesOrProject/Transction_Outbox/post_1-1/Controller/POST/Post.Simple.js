
import shortid from "shortid";
import {User} from "../../model/Version.Student.js";

export const user_from = async (req, res) => {

const session = await mongoose.startSession();


  try {
    const { name, email ,password } = req.body;


 session.startTransaction();

     // 1️⃣ Validation 
    if (!name || !email  || !password  ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

  await Outbox.create([{
      eventType:"USER_SIGNUP",
      payload:{
        name,
        email,
        password
      }
    }],{session});
    
   





    // 2️⃣ Prevent duplicate email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    // 3️⃣ Hash password


    // 4️⃣ Create user
    const user = await User.create({
      name,
      email,
      password,
      shortId: shortid.generate(),
    });


        await session.commitTransaction();
    session.endSession();


    // 5️⃣ Secure response
    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {


        await session.abortTransaction();
    session.endSession();
    console.error("User creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
