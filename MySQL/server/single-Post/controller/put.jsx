✅ 1️⃣ Basic PUT API (Update User by ID)
app.put('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const query = `
      UPDATE demotable
      SET name = $1, email = $2
      WHERE id = $3
      RETURNING *
    `;

    const result = await pool.query(query, [name, email, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      message: 'User updated successfully',
      data: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

🧾 Example
Request:
PUT /users/1

{
  "name": "Updated Name",
  "email": "updated@gmail.com"
}

Response:
{
  "message": "User updated successfully",
  "data": {
    "id": 1,
    "name": "Updated Name",
    "email": "updated@gmail.com"
  }
}
