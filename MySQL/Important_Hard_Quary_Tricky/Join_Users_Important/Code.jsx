SELECT users.name, messages.message
FROM users
INNER JOIN messages
ON users.id = messages.user_id;

///////////////////////////////////////////

SELECT users.name, messages.message
FROM users
INNER JOIN messages
ON users.id = messages.from_user_id;



Users Table

1 ──► Jul
2 ──► Anku


Messages Table

from_user_id = 1 ─────────────┐
                              │
                              ▼
                           Jul
                              │
                              ▼
                  "hi i am xxx watch johnny"


from_user_id = 2 ─────────────┐
                              │
                              ▼
                           Anku
                              │
                              ▼
                       "hi i am xxx"

from_user_id = 1 → Jul sent the message.
from_user_id = 2 → Anku sent the message.

///////////////////////////////////////////////

SELECT
    sender.name AS sender,
    receiver.name AS receiver,
    messages.message


FROM messages


INNER JOIN users AS sender

    ON sender.id = messages.from_user_id

INNER JOIN users AS receiver

    ON receiver.id = messages.to_user_id;