✅ Layer 2: Load Shedding (Protect system health)

Example:

let activeRequests = 0;
const MAX_ACTIVE = 100;

app.use((req, res, next) => {
  if (activeRequests > MAX_ACTIVE) {
    return res.status(503).json({ error: "Server overloaded" });
  }

  activeRequests++;
  res.on("finish", () => activeRequests--);
  next();
});





const loadShedding = (req, res, next) => {
  if (activeRequests >= MAX_CONCURRENT) {
    return res.status(503).json({
      message: "Server busy. Try again later."
    });
  }

  activeRequests++;
  res.on("finish", () => {
    activeRequests--;
  });

  next();
};

Step 3: Apply to GET route
app.get("/users", loadShedding, async (req, res) => {
  ...
});
