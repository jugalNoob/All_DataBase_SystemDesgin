import { pool } from '../../connect/pg.js';


export async function createTables() {


CREATE TABLE users (

    id SERIAL PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(255) UNIQUE NOT NULL,

    is_online BOOLEAN DEFAULT FALSE,

    last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);




CREATE TABLE messages (

    id SERIAL PRIMARY KEY,

    from_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

    to_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

    message TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

}