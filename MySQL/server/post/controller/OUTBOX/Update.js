await pool.query(
  `
  UPDATE public.outbox
  SET status = 'COMPLETE',
      count = count + 1
  WHERE id = $1
  `,
  [eventId]
);