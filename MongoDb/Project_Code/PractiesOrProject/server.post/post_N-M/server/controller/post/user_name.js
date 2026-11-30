
// import { WriteConcernError } from "mongodb";
import  {schemalogin} from  '../../model/login/student.js'

export const createUser = async (req, res) => {

  try {

    const {name , email,password ,hobbies, array}=req.body
  const user = await schemalogin.create(
    [{   name: req.body.name,
  email: req.body.email,
  password: req.body.password,
  hobbies: req.body.hobbies,
  array: req.body.array }],
    { writeConcern: { w: "majority", wtimeout: 2000 } }
  );

  // 2. Generate random number and save using your custom method
  await user[0].mains();


res.status(201).json({
    message: "User created",
    user: user[0]
  });

} catch (error) {

  // 🔥 Duplicate Key Error
  if (error.code === 11000) {
    return res.status(400).json({ message: "Email already exists" });
  }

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
}

 
};
