export async function up(db) {
  await db.collection("users").updateMany(
    { name: { $exists: true } },
    { $rename: { name: "fullName" } }
  );
}

export async function down(db) {
  await db.collection("users").updateMany(
    { fullName: { $exists: true } },
    { $rename: { fullName: "name" } }
  );
}