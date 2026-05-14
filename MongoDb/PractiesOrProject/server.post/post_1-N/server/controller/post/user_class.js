import { createUserService } from '../services/user.service.js';


import { createUserService } from '../services/user.service.js';

export const createUser = async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    const err = new Error("Name and email are required");
    err.statusCode = 400;
    throw err;
  }

  const result = await createUserService({ name, email });

  res.status(201).json({
    success: true,
    data: result
  });
};
