import { Response } from "../../utils/response.js";

const WebProductController = {
    list: async (req, res) => {
        return Response.success(res, "Product list fetched successfully");
    },
    detail: async (req, res) => {
        return Response.success(res, "Product details fetched successfully");
    },
};

export default WebProductController;
