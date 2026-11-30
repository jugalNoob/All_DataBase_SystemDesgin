import { kafka } from "../Kafka.Client/client.js";

export async function init() {
    const admin = kafka.admin();

    try {
        await admin.connect();

        const topic = "signUp_user";
        const groupId = "signup-group";

        // 1. Topic metadata
        const metadata = await admin.fetchTopicMetadata({
            topics: [topic]
        });

        const topicData = metadata.topics.find(
            t => t.name === topic
        );

        const partitionCount = topicData.partitions.length;

        // 2. Latest broker offsets
        const brokerOffsets = await admin.fetchTopicOffsets(topic);

        // 3. Consumer committed offsets
        const consumerOffsets = await admin.fetchOffsets({
            groupId,
            topic
        });

        // 4. Combine partition information
        const partitions = brokerOffsets.map(broker => {
            const consumer = consumerOffsets.find(
                c => c.partition === broker.partition
            );

            const brokerOffset = Number(broker.offset);
            const consumerOffset = Number(consumer?.offset ?? 0);

            return {
                partition: broker.partition,
                brokerOffset,
                consumerOffset,
                lag: brokerOffset - consumerOffset
            };
        });

        const result = {
            topic,
            groupId,
            partitionCount,
            partitions
        };

        console.log(
            JSON.stringify(result, null, 2)
        );

    } catch (error) {
        console.error("❌ Admin error:", error);
        throw error;

    } finally {
        await admin.disconnect();
    }
}

init();

