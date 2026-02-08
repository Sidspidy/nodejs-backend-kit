import User from "../../models/user.model.js";

const AdminUserService = {
    list: async (query) => {
        return await User.find(query);
    },
    detail: async (id) => {
        return await User.findById(id);
    },
    create: async (data) => {
        return await User.create(data);
    },
    update: async (id, data) => {
        return await User.findByIdAndUpdate(id, data, { new: true });
    },
    remove: async (id) => {
        return await User.findByIdAndDelete(id);
    },
};

export default AdminUserService;
