3. Avoid Large $lookup

Bad:

{
  $lookup: {
    from: "orders",
    localField: "_id",
    foreignField: "userId",
    as: "orders"
  }
}

Problem:

loads huge arrays

memory explosion
{
  $lookup: {
    from: "orders",
    let: { userId: "$_id" },
    pipeline: [
      {
        $match: {
          $expr: {
            $eq: ["$userId", "$$userId"]
          }
        }
      },
      {
        $project: {
          amount: 1,
          status: 1
        }
      }
    ],
    as: "orders"
  }
}