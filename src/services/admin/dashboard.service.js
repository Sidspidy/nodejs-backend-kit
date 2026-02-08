import Order from "../../models/order.model.js";
import User from "../../models/user.model.js";
import Product from "../../models/product.model.js";

const AdminDashboardService = {
    stats: async () => {
        const totalOrders = await Order.countDocuments();
        const totalUsers = await User.countDocuments();
        const totalProducts = await Product.countDocuments();

        return {
            totalOrders,
            totalUsers,
            totalProducts
        };
    },
    summary: async () => {
        return await AdminDashboardService.stats();
    }
};

export default AdminDashboardService;
