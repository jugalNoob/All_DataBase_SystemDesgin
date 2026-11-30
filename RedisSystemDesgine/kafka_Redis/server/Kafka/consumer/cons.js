import { kafka } from "../../config/Kafka.Client/client.js";

const consumer = kafka.consumer({
  groupId: "signup-group"
});


const testConsumer = async () => {

  try {

    // 1. Connect
    await consumer.connect();

    console.log("Consumer connected");


    // 2. Subscribe to topic
    await consumer.subscribe({
      topic: "signUp_user",
      fromBeginning: false
    });

    console.log("Consumer subscribed");


    // 3. Consume messages
    await consumer.run({

      eachMessage: async ({ topic, partition, message }) => {


        console.log(message)



        const data = JSON.parse(
          message.value.toString()
        );


        console.log("Topic:", topic);
        console.log("Partition:", partition);
        console.log("Offset:", message.offset);
        console.log("Data:", data);


        // // Save to MongoDB
        // await saveToMongo(data);

      }

    });


  } catch (error) {

    console.error(
      "Consumer error:",
      error
    );

  }

};


testConsumer();