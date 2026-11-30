async function processMessage(fields) {

  const data = {};

  for (let i = 0; i < fields.length; i += 2) {
    data[fields[i]] = fields[i + 1];
  }

  console.log("Processing:", data);

  // simulate failure

  if (data.email === "fail@gmail.com") {
    throw new Error("Fake processing failure");
  }

  await new Promise(resolve =>
    setTimeout(resolve, 1000)
  );

  console.log("Processing successful");
}