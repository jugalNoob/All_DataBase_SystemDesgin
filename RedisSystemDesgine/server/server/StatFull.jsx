1. Stateful: Session + Redis
When login succeeds, your server saves the user ID in Redis through the session:
req.session.userId = user._id.toString();


The browser receives a cookie containing the session ID, for example:
connect.sid = abc123


When the browser requests /profile, it automatically sends that cookie.
Client

Sends cookie: connect.sid=abc123

Express Session

Reads the session ID from the cookie

Redis

abc123 → userId: 101

MongoDB

Find student with ID 101


The browser does not need to send the user ID itself. Redis helps the server identify the user from the session cookie.