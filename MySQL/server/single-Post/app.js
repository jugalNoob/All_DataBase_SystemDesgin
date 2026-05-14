// server.js

import router from './router/routes.js';
import { createTables } from './model/student.js';

import express from 'express';
import { pool } from './connect/pg.js';

const app = express();
app.use(express.json());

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




const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);


// // Call this once
// await createTables(); // <-- use await if using top-level async

// app.use('/users', router);