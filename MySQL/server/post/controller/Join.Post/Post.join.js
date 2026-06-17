import { pool } from '../../connect/pg.js';

export const createUser = async (
  name,
  age,
  country,
  price
) => {

  const result = await pool.query(
    `
    INSERT INTO users
    (name, age, country, price)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [name, age, country, price]
  );

  return result.rows[0];
};