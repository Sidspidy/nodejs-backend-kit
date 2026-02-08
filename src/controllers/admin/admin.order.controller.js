import AdminOrderService from "../../services/admin/order.service.js";
import { Response } from "../../utils/response.js";

const AdminOrderController = {
  list: async (req, res) => {
    try {
      const data = await AdminOrderService.list(req.query);
      return Response.success(res, "Order list fetched", data);
    } catch (err) {
      return Response.errors(res, err);
    }
  },

  detail: async (req, res) => {
    try {
      const data = await AdminOrderService.detail(req.params.id);
      return Response.success(res, "Order details fetched", data);
    } catch (err) {
      return Response.errors(res, err);
    }
  },

  update: async (req, res) => {
    try {
      const data = await AdminOrderService.update(req.params.id, req.body);
      return Response.success(res, "Order updated", data);
    } catch (err) {
      return Response.errors(res, err);
    }
  },
};

export default AdminOrderController;
