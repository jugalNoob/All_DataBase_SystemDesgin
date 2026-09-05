let count = 0;

const LIMIT = 5;
const WINDOW = 5000;

// Reset counter every 5 seconds
setInterval(() => {
    count = 0;
    console.log("🔄 Counter Reset");
}, WINDOW);

function rateLimit() {

    if (count >= LIMIT) {
        console.log("❌ Too Many Requests");
        return;
    }

    count++;

    console.log(`✅ Request Allowed (${count}/${LIMIT})`);
}