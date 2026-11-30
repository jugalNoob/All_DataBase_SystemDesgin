import { pool } from "../connect/pg.js";

export const createUser = async (name, age) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // 1. Insert user
    const { rows } = await client.query(
      `
      INSERT INTO public.users (name, age)
      VALUES ($1, $2)
      RETURNING *;
      `,
      [name, age]
    );

    const mainrow = rows[0];

    // 2. Insert outbox event
    await client.query(
      `
      INSERT INTO public.outbox (user_id, name)
      VALUES ($1, $2)
      RETURNING *;
      `,
      [mainrow.id, mainrow.name]
    );

    // 3. Commit transaction
    await client.query("COMMIT");

    return mainrow;

  } catch (error) {
    // Rollback if anything fails
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
};