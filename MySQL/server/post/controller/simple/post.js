// insertUser.js
// const pool = require('./db');

import {pool} from '../../connect/pg.js'

export const Postuser = async (name, email, age) => {
  try {
    const res = await pool.query(
      `INSERT INTO users (name, email, age) 
       VALUES ($1, $2, $3) 
       RETURNING *`,
      [name, email, age]
      
    );

    console.log('User added:', res.rows[0]);
    return res.rows[0];

  } catch (err) {
    console.error('Error inserting user:', err.message);
    throw err;
  }
};
