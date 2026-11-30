import userSchema from "./userSchema.js";

export const validateUser = (req, res, next) => {
  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.issues
    });
  }

  req.body = result.data;

  next();
};


router.post(
  "/order",
  validateUser,
  createUser
);