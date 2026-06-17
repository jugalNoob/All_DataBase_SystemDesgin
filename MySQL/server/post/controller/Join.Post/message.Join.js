import { pool } from '../../connect/pg.js';


export const createMessage = async (
  from_user_id,
  to_user_id,
  message
) => {
  const result = await pool.query(
    `
    INSERT INTO messages(
      from_user_id,
      to_user_id,
      message
    )
    VALUES($1, $2, $3)
    RETURNING *
    `,
    [from_user_id, to_user_id, message]
  );

  return result.rows[0];
};