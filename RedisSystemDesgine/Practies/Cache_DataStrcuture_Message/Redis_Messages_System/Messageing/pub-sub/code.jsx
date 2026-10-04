subscriber.subscribe('news')
          |
          v
     Waiting...
          |
          |
publisher.publish('news', 'Hello Jugal')
          |
          v
        Redis
          |
          v
subscriber.on('message')
          |
          v
console.log('Hello Jugal')




publisher.publish('news', 'Hello Jugal');



subscriber.subscribe('news');

subscriber.on('message', (channel, message) => {
    console.log(message);
});






Interview Explanation


subscriber.subscribe('news');

👉 Subscriber starts listening to the news channel.

publisher.publish('news', 'Hello Jugal');

👉 Publisher sends "Hello Jugal" to the news channel.

subscriber.on('message', (channel, message) => {
    console.log(message);
});

👉 Redis pushes the message to all subscribers listening on news.

Output:

Hello Jugal