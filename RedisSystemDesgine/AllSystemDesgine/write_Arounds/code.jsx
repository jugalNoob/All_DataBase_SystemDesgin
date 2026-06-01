Code Example
POST Activity

Write directly to MongoDB.

app.post("/activity", async (req, res) => {

    await Activity.create({
        userId: req.body.userId,
        action: req.body.action,
        time: new Date()
    });

    res.send("saved");
});

Notice:

redis.set(...)

is NOT called.

This is Write Around.

GET Activity Report

Now an admin wants activity data.

app.get("/activity/:userId", async (req, res) => {

    const key = `activity:${req.params.userId}`;

    let data = await redis.get(key);

    if (data) {
        return res.json(JSON.parse(data));
    }

    data = await Activity.find({
        userId: req.params.userId
    });

    await redis.set(
        key,
        JSON.stringify(data),
        "EX",
        300
    );

    res.json(data);

});


