import { pool } from '../../connect/pg.js';

export const test = async (req, res) => {
  const name = req.query.name;

  try {
    const tool = await pool.query(
      `SELECT name, age
       FROM public.users
       WHERE name ILIKE $1`,
      [`%${name}$`]
    );

    res.send(tool.rows);
  } catch (error) {
    console.log(error);
    res.status(500).send("Internal Server Error");
  }
};



2 . 


import { pool } from '../../connect/pg.js';

export const test = async (req, res) => {

  const age = Number(req.query.age);

const name=req.query.name



  try {

    const tool = await pool.query(

      `SELECT *

       FROM public.users

      WHERE name ILIKE $1 and 

      age > $2  `,

       [`%${name}%`,  age]

    );

    res.send(tool.rows);
  } catch (error) {
    console.log(error);
    res.status(500).send("Internal Server Error");
  }
};