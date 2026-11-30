🧪 8. Test it

Run:

node server.js


Then connect:

telnet localhost 6379


Try:

SET name Jugal 5000
GET name


After 5 seconds:

GET name → nil
