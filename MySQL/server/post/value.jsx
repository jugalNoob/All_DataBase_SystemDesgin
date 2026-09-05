INSERT INTO users
(name, age, country, price, hobbies, addresses)
VALUES (
  'main',
  20,
  'India',
  5000,
  ARRAY['Coding','Cricket'],
  '[{"city":"Delhi"}]'::jsonb
)
RETURNING *;