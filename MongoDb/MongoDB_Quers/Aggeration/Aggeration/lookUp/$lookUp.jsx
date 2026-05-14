
// ----------------->><><><>
db.messages.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "from",
      foreignField: "_id",
      as: "user"
    }
  }
])



db.messages.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "from",
      foreignField: "_id",
      as: "user"
    }
  },
  {
    $unwind: "$user"
  }
])


// ------------------ >?>><><><><> 

db.messages.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "from",
      foreignField: "_id",
      as: "fromUser"
    }
  },
  { $unwind: "$fromUser" },

  {
    $lookup: {
      from: "users",
      localField: "to",
      foreignField: "_id",
      as: "toUser"
    }
  },
  { $unwind: "$toUser" }
])




// ------------------------------>><<<><><><><>

✅ Add second lookup (for to)
db.messages.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "from",
      foreignField: "_id",
      as: "fromUser"
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "to",
      foreignField: "_id",
      as: "toUser"
    }
  }
])

⚡ Remember (very important):
from = which collection to join
localField = field in current collection
foreignField = field in other collection
as = output field (always array)