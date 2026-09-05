async function test(req, res) {
    const key = "students";

    const value = await redis.get(key);

    // Cache HIT
    if (value !== null) {
        return res.status(200).json({
            message: JSON.parse(value)
        });
    }

    // Cache MISS → MongoDB
    const students = await student.find();

    // No data → negative cache
    if (students.length === 0) {
        await redis.setEx(key, 50, JSON.stringify([]));

        return res.status(404).json({
            message: "Data not found"
        });
    }

    // Store actual data
    await redis.setEx(
        key,
        50,
        JSON.stringify(students)
    );

    return res.status(200).json({
        message: students
    });
}