// server.js
import express from 'express';
import router from './router/routes.js';
import { createTables } from './model/student.js';

const app = express();
app.use(express.json());

// Call this once
await createTables(); // <-- use await if using top-level async

app.use(router)
// app.use('/api', router);

// app.use('/users', router);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
