import { user as UserModel } from '../../model/order_Schema/user.js';
import { bloom } from '../bloomFliter/bloom.js';

export const getUser = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }


if (!bloom.mightContain(`email:${email}`)) {
  return res.status(404).json({ message: "User not found" });
}


if (!bloom.mightContain(`user:${userId}`)) {
  return res.status(404).json({ message: "User not found" });
}

    // 🔥 STEP 2: DB Check
    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found (DB)"
      });
    }

    return res.status(200).json(user);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
