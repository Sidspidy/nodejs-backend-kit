import { Response } from "../../utils/response.js";

const WebOrderController = {
    list: async (req, res) => {
        return Response.success(res, "Order list fetched successfully");
    },
    detail: async (req, res) => {
        return Response.success(res, "Order details fetched successfully");
    },
    create: async (req, res) => {
        return Response.success(res, "Order created successfully");
    },
};

export default WebOrderController;
