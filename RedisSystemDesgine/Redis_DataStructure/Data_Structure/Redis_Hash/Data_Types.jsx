Command,What it does,Example
hSet,Set one or many fields,"hSet(key, field, value) or object"
hGet,Get one field,"hGet(key, field)"
hGetAll,Get entire hash as object,hGetAll(key)
hDel,Delete field(s),"hDel(key, field)"
hIncrBy,Increase number field,"hIncrBy(key, 'likes', 1)"
hExists,Check if field exists,"hExists(key, field)"
hKeys,Get all field names,hKeys(key)
hLen,Get number of fields in hash,hLen(key)