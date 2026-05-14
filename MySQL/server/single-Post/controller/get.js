app.get('/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM demotable');

    res.status(200).json({
      message: 'Users fetched successfully',
      data: result.rows
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});



// ---- :

app.get('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM demotable WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      message: 'User fetched successfully',
      data: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});








GET with Pagination (Real-world 🔥)

app.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 5 } = req.query;

    const offset = (page - 1) * limit;

    const result = await pool.query(
      'SELECT * FROM demotable LIMIT $1 OFFSET $2',
      [limit, offset]
    );

    res.status(200).json({
      page,
      limit,
      data: result.rows
    });

  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});
