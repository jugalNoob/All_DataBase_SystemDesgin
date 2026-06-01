4. no-cache
Cache-Control: no-cache

Many people misunderstand this.

It does not mean "don't cache."

It means:

"You may store it, but ask the server before using it."

Flow
Browser Cache
     │
     ▼
Ask Server:
"Is my cached copy still valid?"

If valid:

304 Not Modified

Browser uses cached copy.

Very little data transferred.