10. $$REMOVE

Special MongoDB variable.

It can conditionally remove a field.

Example:

{
  $set: {
    password: {
      $cond: [
        { $eq: ["$role", "admin"] },
        "$password",
        "$$REMOVE"
      ]
    }
  }
}

If user is not admin:

{
  name: "Jugal",
  role: "user"
}

The password field is removed.