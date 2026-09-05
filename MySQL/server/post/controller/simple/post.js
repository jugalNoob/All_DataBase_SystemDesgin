import { pool } from "../connect/pg.js";

export const createUser = async (name, age, country, price, hobbies, addresses) => {
  const { rows } = await pool.query(
    `
    INSERT INTO users (name, age, country, price, hobbies, addresses)
    VALUES ($1, $2, $3, $4, $5::text[], $6::jsonb)
    RETURNING *;
    `,
    [
      name,
      age,
      country,
      price,
      Array.isArray(hobbies) ? hobbies : [],
      JSON.stringify(addresses ?? []),
    ]
  );

  return rows[0];
};