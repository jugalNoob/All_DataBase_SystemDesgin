1. What is a cookie?
A cookie is a small piece of data stored in the user's browser.

For example, after login, the server sends a cookie to the browser:
connect.sid = abc123


When the browser requests /profile, it sends this cookie back to the server.

Think of a cookie like a token or ticket that the browser carries.
2. What is a session?
A session is data that the server uses to remember a user across multiple requests.

For example, Redis might store:
Session ID: abc123
Session data:
{
  "userId": "101"
}


The browser only needs the session ID cookie. The actual session data is stored on the server side, in Redis when you configure Redis as your session store.

Think of a session like a record in the server's register.
3. How do cookies and sessions work together?
Browser

Cookie: connect.sid=abc123

Browser sends cookie with /profile request
Express server

Reads the session ID from the cookie

Redis

Finds session data for abc123

userId: 101

MongoDB

Finds the user with ID 101


Example in Express
// Save user ID in the server-side session
req.session.userId = user._id.toString();


With express-session configured, the session data is saved through your Redis store, and the browser receives a session ID cookie.

Later:
// Read user ID from the loaded session
console.log(req.session.userId);


Express uses the incoming cookie to load the session before your route runs.
4. Cookie vs. session
Feature	Cookie	Session
What is it?	Small browser-stored data	Server-side user/session data
Where is it stored?	Browser	Server or a session store such as Redis
What does it contain?	For example, a session ID	For example, a user ID
Sent with requests?	Yes, when cookie rules allow	No, not directly
Purpose	Carries information between browser and server	Helps the server remember the user
Example	connect.sid=abc123	userId=101
5. What happens when the user logs out?
- Cookie: The server tells the browser to clear the session cookie.
- Session: The server destroys the session in Redis.
After the session is destroyed, the old session ID should no longer identify an active login.

Remember this simple rule:
- Cookie = stored in the browser.
- Session = data used by the server to remember the user.
- Redis = where your server-side session data is stored.