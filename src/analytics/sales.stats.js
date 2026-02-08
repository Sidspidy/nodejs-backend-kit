import Order from "../models/order.model.js";

export const getSalesStats = async (startDate, endDate) => {
  const stats = await Order.aggregate([
    {
      $match: {
        createdAt: { $gte: startDate, $lte: endDate },
        paymentStatus: "paid",
      },
    },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        totalSales: { $sum: "$itemTotal" },
        orderCount: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  return stats.map(({ _id, totalSales, orderCount }) => ({
    date: _id,
    totalSales,
    orderCount,
  }));
};
