import { pool } from "../connect/pg.js";

export const update = async (name, age) => {


    try {

        
  const { rows } = await pool.query(
    `
    UPDATE users
    SET name = $1
    WHERE age = $2
    RETURNING *;
    `,
    [name, age]
  );

  return rows[0];
        
    } catch (error) {
        
    }

};