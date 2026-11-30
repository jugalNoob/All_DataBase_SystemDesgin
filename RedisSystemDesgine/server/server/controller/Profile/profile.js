
app.get('/profile', async (req, res) => {
  try {
    // Check session
    if (!req.session.userId) {
      return res.status(401).json({
        error: 'Please login first'
      });
    }

    // Get user ID from session and find user
    const user = await student.findById(req.session.userId)
      .select('-password');

      console.log(user)
    if (!user) {
      return res.status(401).json({
        error: 'User not found'
      });
    }

    return res.json({
      message: 'Authenticated successfully',
      user
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Internal server error'
    });
  }
});


