export const getOffset = async (req, res) => {
  try {

    const query = buildStudentQuery(req.query);

    const limit = parseInt(req.query.limit) || 10;
    const page = parseInt(req.query.page) || 1;

    const skip = (page - 1) * limit;

    

    const users = await RegisterGet
      .find(query)
      .sort({ _id: 1 })
      .skip(skip)
      .limit(limit + 1);

    let hasMore = false;

    if (users.length > limit) {
      hasMore = true;
      users.pop();
    }

    res.status(200).json({
      page,
      limit,
      hasMore,
      data: users
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};


