import User from "../models/user.model.js";

export const getUserStats = async (startDate, endDate) => {
  const stats = await User.aggregate([
    {
      $match: {
        createdAt: { $gte: startDate, $lte: endDate },
      },
    },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  return stats.map(({ _id, count }) => ({
    date: _id,
    newUsers: count,
  }));
};
