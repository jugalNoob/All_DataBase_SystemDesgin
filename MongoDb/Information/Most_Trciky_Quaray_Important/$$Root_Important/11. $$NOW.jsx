11. $$NOW

Gets the current datetime.

{
  $set: {
    createdAt: "$$NOW"
  }
}

Result:

{
  name: "Jugal",
  createdAt: ISODate("2026-08-14T...")
}