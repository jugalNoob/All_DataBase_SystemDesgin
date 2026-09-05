Correct, minimal migration


JavaScriptdb.users.updateMany(
  { email: { $exists: false } },   // only documents that truly lack the field
  { $set: { email: null } }
)


That’s all you need. After this runs,
 every document has an email field 
 (either a real value or null).


 2 . .  

Better practices / improvements

Prefer a real default instead of null (if it makes sense for your domain)JavaScriptdb.users.updateMany(
  { email: { $exists: false } },
  { $set: { email: "" } }          // or some sentinel value
)


3 . . . 

Make the migration idempotent and saferJavaScriptdb.users.updateMany(
  {
    $or: [
      { email: { $exists: false } },
      { email: null }               // also clean up any accidental nulls if desired
    ]
  },
  { $set: { email: null } }         // or your preferred default




)