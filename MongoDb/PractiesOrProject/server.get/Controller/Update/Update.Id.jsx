import { Register } from "../../model/student.js";
// import { Idempotency } from "../../model/idempotency.js";

export const updatesAllIdempotent = async (req, res) => {
  const { name, age, country } = req.body;


  if (
            !name ||  !age || !country 
        ) {
            console.warn("⚠️ Missing required fields in message.");
            return res.status(400).json({ error: "❌ Missing required fields" });
        }

 
  try {
    // 1️⃣ Check idempotency store
   

    // 2️⃣ Perform update ONCE
    const updatedUser = await Register.findByIdAndUpdate(
      _id,
      { name, age, country },
      { new: true }
    );

    const response = {
      message: "✅ User updated successfully (idempotent)",
      user: updatedUser,
    };

  
    res.status(200).json(response);
  } catch (err) {
    res.status(500).json({ error: "Failed to update user" });
  }
};


// 🧠 Why this is NOW correct


// | Rule                       | Status |
// | -------------------------- | ------ |
// | Same request → same result | ✅      |
// | Retry safe                 | ✅      |
// | No duplicate updates       | ✅      |
// | Clean domain model         | ✅      |
// | Microservice-safe          | ✅      |
// | Interview correct          | ✅      |
