app.get("/profile", verifyJWT, async (req, res) => {
  try {
    // Verify that the Redis-backed session exists
    if (!req.session.userId) {
      return res.status(401).json({
        error: "Session expired. Please login again."
      });
    }

    // Ensure JWT and session identify the same user
    if (req.auth.userId !== req.session.userId) {
      return res.status(401).json({
        error: "JWT and session do not match"
      });
    }

    const user = await student
      .findById(req.session.userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    return res.json({ user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Internal server error"
    });
  }
});