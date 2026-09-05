const page = 3;
const limit = 10;

const offset = (page - 1) * limit;

const sql = `
SELECT *
FROM users
ORDER BY age ASC
LIMIT ? OFFSET ?;
`;