const result = await RegisterGet.aggregate([
  { $match: query },
  {
    $facet: {
      data: [
        { $sort: { age: 1 } }, // optional
        { $skip: skip },
        { $limit: limit }
      ],
      totalCount: [
        { $count: "count" }
      ]
    }
  }
]);

const users = result[0].data;
const total = result[0].totalCount[0]?.count || 0;
