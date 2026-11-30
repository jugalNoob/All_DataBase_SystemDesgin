
import redisClient from './config/redis/redis.js';

async function sub() {
  try {
    const subscriber = redisClient.duplicate();

    subscriber.on('ready', async () => {
      console.log('Subscriber Redis is ready');

      try {
        await subscriber.subscribe('pub');
        console.log('Subscribed to channel: pub');
      } catch (error) {
        console.error('Subscribe error:', error);
      }
    });

    subscriber.on('message', (channel, message) => {
      console.log('Channel:', channel);
      console.log('Received:', message);

      try {
        const data = JSON.parse(message);
        console.log('Parsed object:', data);
      } catch (error) {
        console.log('Invalid JSON:', error.message);
      }
    });

    subscriber.on('error', (error) => {
      console.error('Redis error:', error.message);
    });
  } catch (error) {
    console.error('Subscriber error:', error);
  }
}

sub();
