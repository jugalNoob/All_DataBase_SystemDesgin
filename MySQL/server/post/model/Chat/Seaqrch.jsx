SELECT * FROM messages
JOIN users sender ON sender.id = messages.from_user_id
JOIN users receiver ON receiver.id = messages.to_user_id;