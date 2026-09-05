let count = 0;

setInterval(() => {
    count = 0;
    console.log("Window Reset");
}, 5000);

function rateLimit() {

    if (count >= 5) {
        console.log("❌ Too Many Requests");
        return;
    }

    count++;

    console.log("✅ Allowed", count);
}