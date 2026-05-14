👉 How MongoDB replica set internally handles writeConcern (diagram)


💡 Best Practice

For critical systems:

writeConcern: { w: "majority", j: true, wtimeout: 5000 }

w: "majority" → replication
j: true → journal (disk durability)
wtimeout → fail fast



const user = await User.create(
  [{ name, email }],
  { writeConcern: { w: 1, wtimeout: 2000 } }
);




⚡ Bonus (Advanced Improvement)

Add idempotency (VERY important for Kafka / retries):

await User.updateOne(
  { email },
  { $setOnInsert: { name, email } },
  { upsert: true }
);


👉 Prevents duplicate inserts even on retries





try {
  const user = await User.create(
    [{ name, email }],
    { writeConcern: { w: "majority", wtimeout: 2000 } }
  );

  res.status(201).json({
    message: "User created",
    user: user[0]
  });

} catch (error) {

  // 🔥 Duplicate Key Error
  if (error.code === 11000) {
    return res.status(400).json({ message: "Email already exists" });
  }

  // 🔥 Write Concern Error (MongoDB level)
  if (error?.writeConcernErrors?.length > 0) {
    console.error("WriteConcernError:", error.writeConcernErrors);

    return res.status(500).json({
      message: "Write concern failed (replication issue)",
    });
  }

  // 🔥 Generic Error
  console.error(error);
  res.status(500).json({ message: "Server Error" });
}
