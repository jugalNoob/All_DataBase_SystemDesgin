import { user } from '../../model/order_Schema/user.js';

export const createname = async (req, res) => {
  try {
    const { name } = req.body;

    const newUser = await user.create({ name });

    res.json(newUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
