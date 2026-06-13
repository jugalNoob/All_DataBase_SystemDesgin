Interview Answer

You can say:

"I use cache prewarming at application startup to load student data 
into Redis before traffic arrives. The API follows the cache-aside
pattern, checking Redis first and falling back to MongoDB if needed.
I also use a cron job to refresh the cache periodically in the background so
frequently accessed data stays fresh."