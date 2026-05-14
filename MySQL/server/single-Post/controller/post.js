// insertUser.js
// const pool = require('./db');

import {pool} from '../connect/pg.js'

app.post('/form', async (req, res) => {
  try {
    const { name, email } = req.body;


    const query = `
      INSERT INTO demotable (name, email)
      VALUES ($1, $2)
      RETURNING *
    `;

    const result = await pool.query(query, [name, email]);

    res.status(201).json({
      message: 'User inserted successfully',
      data: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});


