const express = require('express');
const { createClient } = require('redis');

const app = express();
app.use(express.json());

const client = createClient();
client.connect();

// Add click (add userId to HyperLogLog)
app.post('/click', async (req, res) => {
    const { userId } = req.body;

    await client.pfAdd('clicks:hll', userId);
    res.json({ message: 'Click recorded' });
});

// Get unique click count
app.get('/click/count', async (req, res) => {
    const count = await client.pfCount('clicks:hll');
    res.json({ uniqueClicks: count });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});