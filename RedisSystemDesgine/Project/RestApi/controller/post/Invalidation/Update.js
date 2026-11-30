export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const user = await Login.findByIdAndUpdate(
      id,
      {
        name,
        email
      },
      {
        new: true
      }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Invalidate cache
    await Promise.all([
      redisClient.del("users:all"),
      redisClient.del(`users:${id}`)
    ]);

    res.status(200).json(user);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to update user"
    });
  }
};