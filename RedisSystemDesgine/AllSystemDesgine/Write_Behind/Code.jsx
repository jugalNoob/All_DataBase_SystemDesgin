const shortid = require('shortid');
const redisClient = require('../../Redis/redisClient');
const { PostsendMessage } = require('./Producer/Postproducer');

function socketHandler(io, socket) {
  let lastRandomNumber = null;
  let isConnected = true;

  const emitInterval = setInterval(async () => {
    lastRandomNumber = Math.floor(Math.random() * 100);
    socket.emit('randomNumber', lastRandomNumber);

  }, 2000);

  

  const saveInterval = setInterval(async () => {
    if (!isConnected || lastRandomNumber === null) return;

    const payload = {
      socketId: socket.id,
      value: lastRandomNumber,
      shortId: shortid.generate(),
      timestamp: new Date().toISOString(),
    };
  

    /// Important Part In Redis  write Behind

     // 2️⃣ Increment version (used for cache key)
    const version = await redisClient.incr("students:version");
    const cacheKey = `students:list:v${version}:page:1`;

    
   // 4️⃣ Write to L1 cache
    l1Cache.set(cacheKey, [payload]);


    // 3️⃣ Write to L2 Redis
    await redisClient.set(cacheKey, JSON.stringify([payload]), "EX", 60);


 

    // 5️⃣ Flush L1 cache for safety
    // (optional: depends on whether you cache multiple keys)
    // l1Cache.flushAll();





  // Kafka Send producer -------------------->><><><><>

    await PostsendMessage(
      'socket-random-number',
      payload,
      socket.id
    );
  }, 3000);


  


  socket.on('disconnect', () => {
    isConnected = false;
    clearInterval(emitInterval);
    clearInterval(saveInterval);
  });
}

module.exports = socketHandler;
