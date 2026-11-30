

app.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        error: 'Logout failed'
      });
    }

    res.clearCookie('connect.sid', {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/'
    });

    return res.json({
      message: 'Logout successful'
    });
  });
});
