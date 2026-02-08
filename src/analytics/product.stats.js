import Order from "../models/order.model.js";

export const getTopProducts = async (limit = 5) => {
  const stats = await Order.aggregate([
    { $unwind: "$cartItems" },
    {
      $group: {
        _id: "$cartItems.productId",
        quantitySold: { $sum: "$cartItems.quantity" },
      },
    },
    {
      $lookup: {
        from: "products",
        localField: "_id",
        foreignField: "_id",
        as: "product",
      },
    },
    { $unwind: "$product" },
    {
      $project: {
        _id: 0,
        name: "$product.name",
        quantitySold: 1,
      },
    },
    { $sort: { quantitySold: -1 } },
    { $limit: limit },
  ]);

  return stats;
};
