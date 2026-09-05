Example

Internet

      |
      |
  Load Balancer
      |
 ---------------------
 |                   |
Old App         New App
(real)         (shadow)

Old app sends response.

New app only tests.

Users never know.





Why?

Find bugs

Check performance

Check logs

No customer impact

Example

Payment system

Old

Payment v1

New

Payment v2

Both receive same request.

Customer only gets v1 result.