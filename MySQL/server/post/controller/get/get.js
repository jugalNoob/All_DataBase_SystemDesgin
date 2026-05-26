async function getAllUsers() {
  try {
    const res = await pool.query('SELECT * FROM users ORDER BY id ASC');
    return res.rows;
  } catch (err) {
    throw new Error(err.message);
  }
}

module.exports = { addUser, getAllUsers };