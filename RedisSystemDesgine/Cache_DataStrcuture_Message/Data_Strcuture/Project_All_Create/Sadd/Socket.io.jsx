Socket.IO Example

io.on("connection", async (socket) => {

    const userId = socket.handshake.auth.userId;

    await redis.sAdd(
        "online_users",
        userId
    );

    socket.on("disconnect", async () => {

        await redis.sRem(
            "online_users",
            userId
        );

    });

});

