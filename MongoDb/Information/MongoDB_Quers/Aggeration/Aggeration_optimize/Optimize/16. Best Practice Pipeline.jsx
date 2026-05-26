16. Best Practice Pipeline Structure

Production style:

[
  { $match: {} },

  { $project: {} },

  { $lookup: {} },

  { $unwind: "" },

  { $group: {} },

  { $sort: {} },

  { $skip: 0 },

  { $limit: 20 }
]