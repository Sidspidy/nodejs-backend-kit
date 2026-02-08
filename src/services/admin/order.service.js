import Order from "../../models/order.model.js";

const AdminOrderService = {
    list: async (query) => {
        return await Order.find(query).populate("userId", "name email");
    },
    detail: async (id) => {
        return await Order.findById(id).populate("userId", "name email");
    },
    update: async (id, data) => {
        return await Order.findByIdAndUpdate(id, data, { new: true });
    },
};

export default AdminOrderService;
