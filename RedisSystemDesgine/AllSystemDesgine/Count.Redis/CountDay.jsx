const express = require('express');
const { createClient } = require('redis');
const dayjs = require('dayjs');

const app = express();
app.use(express.json());

const client = createClient();
client.connect();

// Helper: get today key
function getDailyKey(date = dayjs()) {
    return clicks:hll:${date.format('YYYY-MM-DD')};
}

// 1️⃣ Record click
app.post('/click', async (req, res) => {
    const { userId } = req.body;

    const key = getDailyKey();
    await client.pfAdd(key, userId);

    // expire after 30 days (automatic rolling cleanup)
    await client.expire(key, 60 * 60 * 24 * 30);

    res.json({ message: 'Click recorded', key });
});

// 2️⃣ Get today's unique clicks
app.get('/click/today', async (req, res) => {
    const key = getDailyKey();
    const count = await client.pfCount(key);

    res.json({ date: key, uniqueClicks: count });
});

// 3️⃣ Get rolling N-day unique clicks
app.get('/click/rolling/:days', async (req, res) => {
    const days = parseInt(req.params.days);
    const keys = [];

    for (let i = 0; i < days; i++) {
        const date = dayjs().subtract(i, 'day');
        keys.push(getDailyKey(date));
    }

    const tempKey = clicks:hll:rolling:${Date.now()};

    // Merge into temporary key
    await client.pfMerge(tempKey, keys);
    const count = await client.pfCount(tempKey);

    await client.del(tempKey);

    res.json({
        days,
        uniqueClicks: count
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');