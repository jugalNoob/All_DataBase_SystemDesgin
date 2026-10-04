
import { pool } from '../../connect/pg.js';
export async function getAllUsers(req) {

  try {

    const {age} = req.query.age
    const res = await pool.query(
      `SELECT age
       FROM users
       where age 1$,`
      [Number(age)]
    );

    return res.rows;

  } catch (err) {

    throw new Error(err.message);

  }
}