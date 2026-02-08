import Product from "../../models/product.model.js";

const AdminProductService = {
    list: async (query) => {
        return await Product.find(query);
    },
    detail: async (id) => {
        return await Product.findById(id);
    },
    create: async (data) => {
        return await Product.create(data);
    },
    update: async (id, data) => {
        return await Product.findByIdAndUpdate(id, data, { new: true });
    },
    remove: async (id) => {
        return await Product.findByIdAndDelete(id);
    },
};

export default AdminProductService;
