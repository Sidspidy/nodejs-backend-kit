import AdminDashboardService from "../../services/admin/dashboard.service.js";
import { Response } from "../../utils/response.js";

const AdminDashboardController = {
  summary: async (req, res) => {
    try {
      const data = await AdminDashboardService.summary();
      return Response.success(res, "Dashboard stats", data);
    } catch (err) {
      return Response.errors(res, err);
    }
  },
};

export default AdminDashboardController;
