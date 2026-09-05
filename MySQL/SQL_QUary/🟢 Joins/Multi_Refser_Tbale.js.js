INSERT INTO users (id, name, email, password)
VALUES (1, 'xxx', 'xxx@gmail.com', '12456');


2. Correct SQL table

CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,

    create table messaagesend(

        id    id INTEGER PRIMARY KEY,

        from id 

        to id 

        message VARCHAR(10000) NOT NULL 
    )
);



CREATE TABLE message_send (
    id INTEGER PRIMARY KEY,
    from_id INTEGER,
    to_id INTEGER,
    message VARCHAR(10000) NOT NULL,

    FOREIGN KEY (from_id) REFERENCES users(id),
    FOREIGN KEY (to_id) REFERENCES users(id)
);

INSERT INTO message_send
(id, from_id, to_id, message)
VALUES
(1, 1, 2, 'Hello!');