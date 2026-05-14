| Feature           | Defined On       | Usage                             | Example                        |
| ----------------- | ---------------- | --------------------------------- | ------------------------------ |
| Instance Methods  | `schema.methods` | Called on document instance       | `user.getProfile()`            |
| Static Methods    | `schema.statics` | Called on model                   | `User.findByEmail()`           |
| `pre` Middleware  | `schema.pre`     | Runs **before** operation         | hash password before save      |
| `post` Middleware | `schema.post`    | Runs **after** operation          | log after save                 |
| Virtuals          | `schema.virtual` | Computed fields, not stored in DB | `user.profile`                 |
| Field Types       | `Schema`         | Data types of fields              | String, Number, Boolean, Date… |
