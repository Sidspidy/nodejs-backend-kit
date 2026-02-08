import { getDateRange } from "../utils/date.utils.js";
import { getSalesStats } from "./sales.stats.js";
import { getUserStats } from "./user.stats.js";
import { getTopProducts } from "./product.stats.js";

export const buildDashboardData = async () => {
  const { start, end } = getDateRange(30);

  const [sales, users, topProducts] = await Promise.all([
    getSalesStats(start, end),
    getUserStats(start, end),
    getTopProducts(),
  ]);

  return {
    salesChart: sales,
    userChart: users,
    topProducts,
  };
};
